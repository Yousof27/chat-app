import { prisma } from "../prisma.js";
export function messageHandler(io, socket) {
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
//# sourceMappingURL=message.js.map