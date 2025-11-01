'use client'
import { socket } from "@/lib/socketClient";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    socket.connect();

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
    });

    return () => {
      socket.disconnect();
    };
  }, []);
  return <div className="text-3xl">Home Page, Hello :)</div>;
}
