import api from './api';

export const  checkAuth = async () => {
    const res = await api.get('/auth/me');
    return res.data;
}