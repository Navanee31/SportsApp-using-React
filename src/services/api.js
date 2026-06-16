import axios from "axios";

const api = axios.create({
    baseURL: "https://sportsapp-backend-44ct.onrender.com",
});

export default api;
