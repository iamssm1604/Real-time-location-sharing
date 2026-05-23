import React, { useEffect, useState, useContext, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { connectSocket, getSocket } from '../services/socketService';
import Map from '../components/map/Map';

const RoomPage = () => {
  const { roomCode } = useParams();
  const { token } = useContext(AuthContext);
  const [members, setMembers] = useState({});
  const [currentUserPosition, setCurrentUserPosition] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (token) {
      // Connect to socket and store the instance
      socketRef.current = connectSocket(token);

      // Join the specific room
      socketRef.current.emit('joinRoom', roomCode);

      // Listen for updates on all members' locations
      socketRef.current.on('roomMembers', (roomMembers) => {
        setMembers(roomMembers);
      });

      // Start watching the user's position
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newPos = { lat: latitude, lng: longitude };
          setCurrentUserPosition(newPos);
          // Send updated location to the server
          socketRef.current.emit('locationUpdate', { roomCode, position: newPos });
        },
        (error) => console.error('Geolocation error:', error),
        { enableHighAccuracy: true }
      );

      // Cleanup on component unmount
      return () => {
        navigator.geolocation.clearWatch(watchId);
        if (socketRef.current) {
          socketRef.current.disconnect();
        }
      };
    }
  }, [token, roomCode]);

  return (
    <div>
      <h2>Room: {roomCode}</h2>
      <div style={{ height: '80vh', width: '100%' }}>
        <Map center={currentUserPosition} members={members} />
      </div>
    </div>
  );
};

export default RoomPage;