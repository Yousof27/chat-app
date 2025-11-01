export function disconnectHandler(socket) {
    socket.on("disconnect", () => {
        console.log(`🔴 Disconnected: ${socket.id}`);
    });
}
//# sourceMappingURL=disconnect.js.map