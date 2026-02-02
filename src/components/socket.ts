import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const SocketConnect = (token: string, userId: number) => {
  const socketUrl = "https://utown-ws.habsida.net";

  if (!token || !userId) {
    console.log("ошибка");
    return;
  }

  if (socket) return;

  socket = io(socketUrl, {
    auth: { token },
    transports: ["polling", "websocket"],
  });

  socket.on("connect", () => {
    console.log("connected", socket?.id);
    socket?.emit("join_room", `user_${userId}`, (ack: unknown) => {
      console.log("join_room ack:", ack);
    });
  });

  socket.on("connect_error", (err) => {
    console.error("connect_error", err.message, err);
  });

  socket.on("order_created", (payload) =>
    console.log("order_created", payload),
  );
  socket.on("order_status_changed", (payload) =>
    console.log("order_status_changed", payload),
  );
  socket.on("order_cancelled", (payload) =>
    console.log("order_cancelled", payload),
  );
  socket.on("payment_completed", (payload) =>
    console.log("payment_completed", payload),
  );
  socket.on("payment_refunded", (payload) =>
    console.log("payment_refunded", payload),
  );
  socket.on("payment_failed", (payload) =>
    console.log("payment_failed", payload),
  );
};
