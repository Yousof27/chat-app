import { Server } from "socket.io";
import { joinRoomHandler } from "./events/joinRoom.js";
import { messageHandler } from "./events/message.js";
import { disconnectHandler } from "./events/disconnect.js";

export function setupSocket(io: Server) {
  io.on("connection", (socket) => {
    console.log(`🟢 Connected: ${socket.id}`);

    joinRoomHandler(io, socket);

    messageHandler(io, socket);

    disconnectHandler(socket);
  });
}
