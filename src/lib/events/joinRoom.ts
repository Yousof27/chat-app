import { Server, Socket } from "socket.io";

export function joinRoomHandler(io: Server, socket: Socket) {
  socket.on("join-room", ({ room, username }) => {
    socket.join(room);
    console.log(`${username} joined ${room}`);
    socket.to(room).emit("user-joined", `${username} has joined the room`);
  });
}
