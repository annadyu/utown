import { io } from "socket.io-client";

export const socket = io("https://utown-api.habsida.net", {
  autoConnect: false,
});