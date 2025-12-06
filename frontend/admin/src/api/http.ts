import axios from "axios";

export const api = axios.create({
	baseURL: import.meta.env.VITE_API_URL,
});

//teste de interceptor para adicionar token em cada requisição
api.interceptors.request.use((config) => {
	config.headers.Authorization = `TOKEN_EXAMPLE`;
	return config;
});
