import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('aula_clara_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export function mensajeError(error) {
  return error.response?.data?.message || 'No pudimos conectar con el servidor. Intenta de nuevo.'
}
