import axios from 'axios';

const API_URL = 'http://localhost:5000/api/rooms'; // Your backend URL

const createRoom = (room_name) => {
  return axios.post(API_URL, { room_name });
};

const roomService = {
  createRoom,
};

export default roomService;