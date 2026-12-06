
import { useEffect, useState } from "react";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
  Polyline,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import type { UbicacionRuta } from "../../features/rutas/rutas.service";

interface PasoOSRM {
  distance: number;
  name: string;
  maneuver: {
    type: string;
    modifier?: string;
  };
}

interface RespuestaOSRM {
  routes?: {
    distance: number;
    duration: number;
    geometry?: {
      coordinates: number[][];
    };
    legs?: {
      steps?: PasoOSRM[];
    }[];
  }[];
}

const iconoUbicacion = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

function AjustarVista({
  ubicaciones,
  recorrido,
}: {
  ubicaciones: UbicacionRuta[];
  recorrido: [number, number][];
}) {
  const mapa = useMap();

  useEffect(() => {
    const coordenadas: [number, number][] = [
      ...ubicaciones.map(
        (punto) => [punto.latitud, punto.longitud] as [number, number]
      ),
      ...recorrido,
    ];

    if (coordenadas.length === 1) {
      mapa.setView(coordenadas[0], 15);
    } else if (coordenadas.length > 1) {
      mapa.fitBounds(L.latLngBounds(coordenadas), {
        padding: [40, 40],
      });
    }
  }, [ubicaciones, recorrido, mapa]);

  return null;
}

function obtenerTextoManiobra(paso: PasoOSRM): string {
  const tipo = paso.maneuver.type;
  const modificador = paso.maneuver.modifier;

  let accion = "Continúa";

  if (tipo === "depart") {
    accion = "Inicia el recorrido";
  } else if (tipo === "arrive") {
    return "Has llegado a tu destino";
  } else if (tipo === "turn") {
    accion = "Gira";
  } else if (tipo === "new name" || tipo === "continue") {
    accion = "Continúa";
  } else if (tipo === "roundabout" || tipo === "rotary") {
    accion = "Ingresa a la rotonda";
  } else if (tipo === "merge") {
    accion = "Incorpórate";
  } else if (tipo === "fork") {
    accion = "Toma la bifurcación";
  } else if (tipo === "end of road") {
    accion = "Al final de la vía, gira";
  }

  if (modificador) {
    const giros: Record<string, string> = {
      left: "a la izquierda",
      right: "a la derecha",
      "slight left": "ligeramente a la izquierda",
      "slight right": "ligeramente a la derecha",
      "sharp left": "pronunciadamente a la izquierda",
      "sharp right": "pronunciadamente a la derecha",
      straight: "de frente",
      uturn: "en U",
    };

    if (
      tipo === "turn" ||
      tipo === "end of road" ||
      tipo === "fork"
    ) {
      accion += ` ${giros[modificador] ?? modificador}`;
    }
  }

  return paso.name
    ? `${accion} por ${paso.name}`
    : accion;
}

function obtenerIconoManiobra(paso: PasoOSRM): string {
  const tipo = paso.maneuver.type;
  const modificador = paso.maneuver.modifier;

  if (tipo === "arrive") return "🏁";
  if (tipo === "depart") return "📍";
  if (tipo === "roundabout" || tipo === "rotary") return "🔄";
  if (tipo === "merge") return "↗️";
  if (tipo === "fork") return "🔀";

  if (
    tipo === "turn" ||
    tipo === "end of road"
  ) {
    if (modificador?.includes("left")) return "⬅️";
    if (modificador?.includes("right")) return "➡️";
    if (modificador === "uturn") return "↩️";
  }

  return "⬆️";
}

function formatearDistancia(metros: number): string {
  if (metros < 1000) {
    return `${Math.round(metros)} m`;
  }

  return `${(metros / 1000).toFixed(2)} km`;
}

export default function MapaRuta({
  ubicaciones,
}: {
  ubicaciones: UbicacionRuta[];
}) {
  const [recorrido, setRecorrido] = useState<[number, number][]>([]);
  const [indicaciones, setIndicaciones] = useState<PasoOSRM[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(false);
  const [distancia, setDistancia] = useState<number | null>(null);
  const [duracion, setDuracion] = useState<number | null>(null);
  const [mostrarIndicaciones, setMostrarIndicaciones] = useState(true);

  useEffect(() => {
    if (ubicaciones.length < 2) {
      setRecorrido([]);
      setIndicaciones([]);
      setDistancia(null);
      setDuracion(null);
      setError(false);
      return;
    }

    const controlador = new AbortController();

    const obtenerRecorrido = async () => {
      try {
        setCargando(true);
        setError(false);
        setRecorrido([]);
        setIndicaciones([]);
        setDistancia(null);
        setDuracion(null);

        const coordenadas = ubicaciones
          .map(
            (punto) => `${punto.longitud},${punto.latitud}`
          )
          .join(";");

        const url =
          `https://router.project-osrm.org/route/v1/driving/${coordenadas}` +
          "?overview=full&geometries=geojson&steps=true";

        const respuesta = await fetch(url, {
          signal: controlador.signal,
        });

        if (!respuesta.ok) {
          throw new Error("No se pudo obtener el recorrido");
        }

        const datos: RespuestaOSRM = await respuesta.json();
        const ruta = datos.routes?.[0];
        const puntos = ruta?.geometry?.coordinates;

        if (!ruta || !puntos || puntos.length === 0) {
          throw new Error("No se encontraron coordenadas");
        }

        const posiciones: [number, number][] = puntos.map(
          ([longitud, latitud]) => [latitud, longitud]
        );

        setRecorrido(posiciones);
        setDistancia(ruta.distance);
        setDuracion(ruta.duration);

        const pasos =
          ruta.legs?.flatMap((tramo) => tramo.steps ?? []) ?? [];

        setIndicaciones(pasos);
      } catch (error) {
        if (
          error instanceof Error &&
          error.name === "AbortError"
        ) {
          return;
        }

        console.error("Error al obtener el recorrido:", error);
        setError(true);
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    };

    obtenerRecorrido();

    return () => controlador.abort();
  }, [ubicaciones]);

  if (ubicaciones.length === 0) {
    return (
      <p className="text-gray-500">
        No hay ubicaciones disponibles para esta ruta.
      </p>
    );
  }

  const centro: [number, number] = [
    ubicaciones[0].latitud,
    ubicaciones[0].longitud,
  ];

  const origen = ubicaciones[0];
  const destino = ubicaciones[ubicaciones.length - 1];

  const enlaceGoogleMaps =
    `https://www.google.com/maps/dir/?api=1` +
    `&origin=${origen.latitud},${origen.longitud}` +
    `&destination=${destino.latitud},${destino.longitud}` +
    "&travelmode=driving";

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-md">
        <MapContainer
          center={centro}
          zoom={14}
          scrollWheelZoom={false}
          style={{ height: "420px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {ubicaciones.map((punto) => (
            <Marker
              key={punto.id}
              position={[punto.latitud, punto.longitud]}
              icon={iconoUbicacion}
            >
              <Popup>
                <strong>
                  {punto.orden_visita}. {punto.nombre}
                </strong>
                <br />
                {punto.descripcion}
                <br />
                {punto.direccion}
              </Popup>
            </Marker>
          ))}

          {recorrido.length > 1 && (
            <Polyline
              positions={recorrido}
              pathOptions={{
                color: "#0d9488",
                weight: 5,
                opacity: 0.85,
              }}
            />
          )}

          <AjustarVista
            ubicaciones={ubicaciones}
            recorrido={recorrido}
          />
        </MapContainer>
      </div>

      {cargando && (
        <p className="text-sm text-blue-600">
          Calculando recorrido e indicaciones...
        </p>
      )}

      {error && (
        <p className="text-sm text-amber-700">
          No se pudo calcular el recorrido. Comprueba tu conexión a Internet.
        </p>
      )}

      {!cargando && recorrido.length > 0 && (
        <>
          <div className="rounded-xl bg-green-50 p-4 text-green-800">
            <p className="font-semibold">
              Recorrido por calles cargado correctamente.
            </p>

            <div className="mt-3 flex flex-wrap gap-6 text-sm">
              <p>
                <strong>Distancia:</strong>{" "}
                {formatearDistancia(distancia ?? 0)}
              </p>

              <p>
                <strong>Duración estimada:</strong>{" "}
                {Math.round((duracion ?? 0) / 60)} minutos en automóvil
              </p>
            </div>
          </div>

          <a
            href={enlaceGoogleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            <span>Cómo llegar con Google Maps</span>
            <span aria-hidden="true">↗</span>
          </a>

          {indicaciones.length > 0 && (
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
              <button
                type="button"
                onClick={() =>
                  setMostrarIndicaciones(!mostrarIndicaciones)
                }
                aria-expanded={mostrarIndicaciones}
                className="flex w-full items-center justify-between p-4 text-left transition hover:bg-gray-50"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    Indicaciones del recorrido
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {indicaciones.length} instrucciones para llegar al destino
                  </p>
                </div>

                <span className="text-xl text-gray-600">
                  {mostrarIndicaciones ? "−" : "+"}
                </span>
              </button>

              {mostrarIndicaciones && (
                <ol className="divide-y divide-gray-100 border-t border-gray-100">
                  {indicaciones.map((paso, indice) => (
                    <li
                      key={indice}
                      className="flex items-center gap-4 px-4 py-3"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xl">
                        {obtenerIconoManiobra(paso)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-gray-800">
                          {obtenerTextoManiobra(paso)}
                        </p>
                      </div>

                      <span className="shrink-0 text-xs font-medium text-gray-500">
                        {formatearDistancia(paso.distance)}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
