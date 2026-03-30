import axios from 'axios';
export const loginUser = (data) => axios.post('/api/auth/login', data);
