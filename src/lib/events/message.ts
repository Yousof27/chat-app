import { Server, Socket } from "socket.io";
import { prisma } from "../prisma.js";

export function messageHandler(io: Server, socket: Socket) {
  socket.on("message", async ({ room, sender, message }) => {
    await prisma.message.create({
      data: {
        content: message,
        user: { connect: { username: sender } },
        room: { connect: { name: room } },
      },
    });

    io.to(room).emit("message", { sender, message });
  });
}
