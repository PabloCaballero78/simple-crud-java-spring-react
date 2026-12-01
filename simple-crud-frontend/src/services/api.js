import axios from 'axios';

// URL del backend. En Docker se define al construir la imagen (REACT_APP_API_URL).
const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL
});

export default api;
