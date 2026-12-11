import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Antes de cada petición, se agrega el token guardado (si existe)
apiClient.interceptors.request.use(function (config) {
  const token = localStorage.getItem('tokenAcceso');

  if (token) {
    config.headers.Authorization = 'Bearer ' + token;
  }

  return config;
});

// Si el servidor responde 401, se borra la sesión guardada
apiClient.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('tokenAcceso');
      localStorage.removeItem('usuario');
    }

    return Promise.reject(error);
  }
);

export default apiClient;
