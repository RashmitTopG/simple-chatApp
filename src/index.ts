import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

let userCount = 1;
let allSockets: WebSocket[] = [];

wss.on("connection", (socket) => {
  allSockets.push(socket);
  userCount += 1;
  console.log("User Connected " + userCount);

  socket.on("message", (message) => {
    allSockets.forEach((s) => {
      console.log("Message Recieved : " + message.toString());
      setTimeout(() => {
        s.send(message.toString() + " : Sent from the Server");
      }, 3000);
    });
  });

  socket.on("disconnect" , ()=>{
    allSockets = allSockets.filter(x=>x!= socket)
  })
});
