import axios from "axios";
import { config } from "../config.js";

export const httpClient = axios.create({
    baseURL: config.api.baseUrl,
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.api.token}`
    },
    timeout: 10000
});
