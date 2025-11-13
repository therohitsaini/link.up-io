import { io } from "socket.io-client";


const SOCKET_URL = import.meta.env.VITE_BACK_END_URL || "http://localhost:3001";

export const socket = io(SOCKET_URL, {
    transports: ["websocket"],
    withCredentials: true,
});
