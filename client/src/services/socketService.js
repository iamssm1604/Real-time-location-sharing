import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000'; // Your backend URL
let socket;

export const connectSocket = (token) => {
  socket = io(SOCKET_URL, {
    auth: {
      token,
    },
  });

  socket.on('connect', () => {
    console.log('Socket connected:', socket.id);
  });

  socket.on('disconnect', () => {
    console.log('Socket disconnected');
  });

  return socket;
};

export const getSocket = () => socket;