import axios from 'axios';

const api = axios.create({
    baseURL: 'https://ogundlcf-websites.ethiodeploy.app',
    withCredentials: true,
    withXSRFToken: true,
    headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
});

export default api;