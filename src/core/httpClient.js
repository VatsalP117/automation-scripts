import axios from "axios";
import { config } from "../config.js";

export const httpClient = axios.create({
    baseURL: config.baseUrl,
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.token}`
    },
    timeout: 10000
});
