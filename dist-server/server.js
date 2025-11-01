// import next from "next";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { setupSocket } from "./src/lib/socketServer.js";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const next = require("next");
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
app.prepare().then(() => {
    const httpServer = createServer((req, res) => handle(req, res));
    const io = new Server(httpServer, {
        path: "/socket.io",
        cors: {
            origin: dev ? "http://localhost:3000" : "https://yourdomain.com",
            // origin: "*",
            methods: ["GET", "POST"],
        },
    });
    setupSocket(io);
    const PORT = process.env.PORT ?? 3000;
    httpServer.listen(PORT, () => {
        console.log(`✅ Backend running on http://localhost:${PORT}`);
        console.log(`Next.js + Socket.IO on the same server`);
    });
});
//# sourceMappingURL=server.js.map