// api.js
import axios from "axios";

// Create an Axios instance
const api = axios.create({
    baseURL: "http://localhost:3000/api", 
    timeout: 5000, 
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true, 
});


export default api;
