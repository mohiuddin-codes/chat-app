const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('একজন ইউজার যুক্ত হয়েছে');

  socket.on('chat message', (data) => {
    io.emit('chat message', data);
  });

  socket.on('disconnect', () => {
    console.log('একজন ইউজার চলে গেছে');
  });
});

server.listen(3000, () => {
  console.log('সার্ভার চলছে: http://localhost:3000');
});