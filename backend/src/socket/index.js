import { Server } from "socket.io";
import { ptyService } from "../services/nodepty-service.js";

export let io;
export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
    },
  });

  io.on("connection", (socket) => {
    console.log("a user connected");

    socket.on("command", (data) => {
      console.log(data);

      ptyService(socket, data);
    });

    socket.on("disconnect", () => {
      console.log("user disconnected");
    });
  });
};
