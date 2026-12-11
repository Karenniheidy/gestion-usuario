import apiClient from '../api/axiosConfig';

const REGISTER_URL = import.meta.env.VITE_AUTH_REGISTER_ENDPOINT;
const LOGIN_URL = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT;
const RECUPERAR_URL = import.meta.env.VITE_AUTH_RECUPERAR_ENDPOINT;
const TIPO_URL = import.meta.env.VITE_USUARIO_TIPO_ENDPOINT;

export async function registrarUsuarioService(datos, archivoFoto) {
  const formData = new FormData();
  formData.append('identificacion', datos.identificacion);
  formData.append('nombres', datos.nombres);
  formData.append('apellidos', datos.apellidos);
  formData.append('correo', datos.correo);
  formData.append('username', datos.username);
  formData.append('tipo', datos.tipo);

  if (archivoFoto) {
    formData.append('fileFoto', archivoFoto);
  }

  const response = await apiClient.post(REGISTER_URL, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response.data;
}

export async function loginService(credenciales) {
  const response = await apiClient.post(LOGIN_URL, {
    username: credenciales.username,
    password: credenciales.password,
  });

  return response.data;
}

export async function recuperarPasswordService(correo) {
  const response = await apiClient.post(RECUPERAR_URL, { correo: correo });

  return response.data;
}

// parametro puede ser 'username' o 'identificacion'
export async function consultarTipoUsuarioService(parametro, valor) {
  const params = {};
  params[parametro] = valor;

  const response = await apiClient.get(TIPO_URL, { params: params });

  return response.data;
}
