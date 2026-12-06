
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Compass, ArrowLeft, Lock, Mail } from "lucide-react";
import { iniciarSesion } from "./auth.service";

export default function Login() {
  const navigate = useNavigate();

  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const manejarIngreso = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setCargando(true);

    try {
      const respuesta = await iniciarSesion(correo.trim(), password);

      // Guardar token si el servicio no lo guardó previamente
      if (respuesta.token) {
        localStorage.setItem("token", respuesta.token);
      }

      // Redirigir según el rol del usuario
      const rol = respuesta.usuario?.rol;

      if (rol === "ADMINISTRADOR") {
        navigate("/admin");
      } else if (rol === "PRESTADOR") {
        navigate("/prestador");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo iniciar sesión."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#102b46] px-5 py-12">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#b58b43]"
        >
          <ArrowLeft size={18} />
          Volver al inicio
        </Link>

        <div className="mb-8 text-center">
          <Compass className="mx-auto mb-4 text-[#b58b43]" size={48} />

          <h1 className="text-2xl font-extrabold text-[#102b46]">
            Acceso al sistema
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Sistema Integral de Gestión Turística de Huamanga
          </p>
        </div>

        <form onSubmit={manejarIngreso} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Correo electrónico
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 focus-within:border-[#b58b43]">
              <Mail size={19} className="text-slate-400" />

              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="Ingrese su correo"
                autoComplete="username"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Contraseña
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3 focus-within:border-[#b58b43]">
              <Lock size={19} className="text-slate-400" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingrese su contraseña"
                autoComplete="current-password"
                required
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-xl bg-[#102b46] py-3.5 font-bold text-white transition hover:bg-[#1b4266] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>
      </div>
    </main>
  );
}
