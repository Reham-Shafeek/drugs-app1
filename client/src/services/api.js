import axios from 'axios';

const API_URL = 'http://127.0.0.1:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getDrugs = () => api.get('/drugs');
export const getDrug = (id) => api.get(`/drugs/${id}`);
export const addDrug = (drugData) => api.post('/drugs', drugData);
export const updateDrug = (id, drugData) => api.put(`/drugs/${id}`, drugData);
export const deleteDrug = (id) => api.delete(`/drugs/${id}`);
export const login = (credentials) => api.post('/login', credentials);

export default api;
