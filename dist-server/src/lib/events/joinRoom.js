export function joinRoomHandler(io, socket) {
    socket.on("join-room", ({ room, username }) => {
        socket.join(room);
        console.log(`${username} joined ${room}`);
        socket.to(room).emit("user-joined", `${username} has joined the room`);
    });
}
//# sourceMappingURL=joinRoom.js.map