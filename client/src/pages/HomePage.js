import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import roomService from '../services/roomService';
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const HomePage = () => {
  const [roomName, setRoomName] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const navigate = useNavigate();

  const handleCreateRoom = async () => {
    if (!roomName) return alert('Please enter a room name');
    try {
      const response = await roomService.createRoom(roomName);
      // The backend needs to be updated to add the creator to the room automatically
      // and then we can navigate to the room page.
      navigate(`/room/${response.data.room_code}`);
    } catch (error) {
      console.error('Error creating room:', error);
    }
  };

  const handleJoinRoom = () => {
    if (!roomCode) return alert('Please enter a room code');
    navigate(`/room/${roomCode}`);
  };

  return (
    <div className="homepage-container">
      <div className="action-box">
        <h2>Create a New Room</h2>
        <Input
          placeholder="Enter Room Name"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
        />
        <Button onClick={handleCreateRoom}>Create Room</Button>
      </div>
      <div className="action-box">
        <h2>Join a Room</h2>
        <Input
          placeholder="Enter Room Code"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value)}
        />
        <Button onClick={handleJoinRoom}>Join Room</Button>
      </div>
    </div>
  );
};

export default HomePage;