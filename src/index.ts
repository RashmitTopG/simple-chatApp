import { WebSocketServer, WebSocket, RawData } from "ws";

interface User {
  socket: WebSocket;
  room: string;
}

const wss = new WebSocketServer({ port: 8080 });

let allSockets: User[] = [];

wss.on("connection", (socket: WebSocket) => {

  socket.on("message", (message: RawData) => {
    const parsedMessage = JSON.parse(message.toString());

    if (parsedMessage.type === "join") {
      allSockets.push({
        socket,
        room: parsedMessage.payload.roomId,
      });
      return;
    }

    if (parsedMessage.type === "chat") {
      const currentUser = allSockets.find(x => x.socket === socket);

      if (!currentUser) return; 
      
      allSockets.forEach(x => {
        if (x.room === currentUser.room) {
          x.socket.send(parsedMessage.payload.message);
        }
      });
    }
  });

  socket.on("close", () => {
    allSockets = allSockets.filter(x => x.socket !== socket);
  });
});
