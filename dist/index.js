"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = require("ws");
const wss = new ws_1.WebSocketServer({ port: 8080 });
let userCount = 1;
let allSockets = [];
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
});
