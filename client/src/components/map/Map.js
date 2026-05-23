// client/src/components/map/Map.js
import React, { useContext, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { AuthContext } from '../../context/AuthContext'; // We'll use this to identify the current user
import jwt_decode from 'jwt-decode';

// A helper component to automatically center the map on the user's position
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  return null;
};

const Map = ({ center, members }) => {
  const { token } = useContext(AuthContext);
  const decodedToken = token ? jwt_decode(token) : null;
  const currentUserId = decodedToken?.user?.id;

  const defaultCenter = [51.505, -0.09]; // Default to London

  return (
    <MapContainer center={center || defaultCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
      <ChangeView center={center} zoom={15} />
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      
      {/* Map over the members object and create a Marker for each */}
      {Object.values(members).map((member) => {
        if (!member.position) return null; // Don't render if no position data
        
        const isCurrentUser = member.id === currentUserId;
        
        return (
          <Marker
            key={member.id}
            position={[member.position.lat, member.position.lng]}
            opacity={isCurrentUser ? 1.0 : 0.7}
          >
            <Popup>
              {member.username} {isCurrentUser && "(You)"}
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default Map;