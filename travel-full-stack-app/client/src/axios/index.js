import axios from 'axios';

const axiosIntance = axios.create({
    baseURL: `${process.env.REACT_APP_BACKEND_URL}/api/`,
    headers: {
        'Content-Type': 'application/json',
    },
})

axiosIntance.interceptors.request.use(config => {
    let token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default axiosIntance;