import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8083/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const fileApi = axios.create({
    baseURL: "http://localhost:8083/api"
});

export const API_BASE_URL = "http://localhost:8083/api";

const AGENT_KEY_STORAGE = "ericsson_agent_key";

export function getAgentKey() {
    return sessionStorage.getItem(AGENT_KEY_STORAGE) || "";
}

export function setAgentKey(key) {
    sessionStorage.setItem(AGENT_KEY_STORAGE, key);
}

export function clearAgentKey() {
    sessionStorage.removeItem(AGENT_KEY_STORAGE);
}

export const agentApi = axios.create({
    baseURL: "http://localhost:8083/api/agent"
});

agentApi.interceptors.request.use((config) => {
    const key = getAgentKey();
    if (key) {
        config.headers["X-Agent-Key"] = key;
    }
    return config;
});

export function agentImageUrl(customerId, side) {
    const key = getAgentKey();
    return `${API_BASE_URL}/agent/kyc/${customerId}/image/${side}?agentKey=${encodeURIComponent(key)}`;
}

export default api;
