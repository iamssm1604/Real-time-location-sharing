const jwt = require('jsonwebtoken');
const { User } = require('../models/associations');
require('dotenv').config();

const roomData = {}; // In-memory store for real-time data

module.exports = (io) => {
  io.use((socket, next) => {
    const token = socket.handshake.auth.token;
    if (!token) return next(new Error('Authentication error'));
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded.user;
      next();
    } catch (err) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', async (socket) => {
    console.log(`Socket connected: ${socket.id} (User ID: ${socket.user.id})`);

    const user = await User.findByPk(socket.user.id, { attributes: ['user_id', 'username'] });
    if (!user) return socket.disconnect();

    socket.on('joinRoom', (roomCode) => {
      socket.join(roomCode);
      if (!roomData[roomCode]) roomData[roomCode] = {};
      roomData[roomCode][socket.id] = {
        id: user.user_id,
        username: user.username,
        position: null,
      };
      io.to(roomCode).emit('roomMembers', roomData[roomCode]);
    });

    socket.on('locationUpdate', ({ roomCode, position }) => {
      if (roomData[roomCode] && roomData[roomCode][socket.id]) {
        roomData[roomCode][socket.id].position = position;
        io.to(roomCode).emit('roomMembers', roomData[roomCode]);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Socket disconnected: ${socket.id}`);
      for (const roomCode in roomData) {
        if (roomData[roomCode][socket.id]) {
          delete roomData[roomCode][socket.id];
          if (Object.keys(roomData[roomCode]).length === 0) {
            delete roomData[roomCode];
          } else {
            io.to(roomCode).emit('roomMembers', roomData[roomCode]);
          }
          break;
        }
      }
    });
  });
};