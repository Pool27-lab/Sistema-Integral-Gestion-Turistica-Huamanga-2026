import api from "../../services/api";

export const iniciarSesion = async (
  correo: string,
  password: string
) => {
  try {
    const respuesta = await api.post("/auth/login", {
      correo,
      password,
    });

    const datos = respuesta.data;

    if (datos.token) {
      localStorage.setItem("token", datos.token);
    }

    return datos;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.mensaje || "Error al iniciar sesión."
    );
  }
};