import { io } from "socket.io-client";
import Cookies from "js-cookie";

const token = Cookies.get("token");

const socket = io("http://localhost:3000", {
  transports: ["websocket"],
  autoConnect: false,
  extraHeaders: {
    Cookie: token
  },
  withCredentials: true
});

export default socket;