import { Socket } from "socket.io";

export function disconnectHandler(socket: Socket) {
  socket.on("disconnect", () => {
    console.log(`🔴 Disconnected: ${socket.id}`);
  });
}
