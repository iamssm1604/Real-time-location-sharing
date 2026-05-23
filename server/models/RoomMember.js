const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const RoomMember = sequelize.define('RoomMember', {
  lat: {
    type: DataTypes.DECIMAL(10, 8),
    allowNull: true,
  },
  lng: {
    type: DataTypes.DECIMAL(11, 8),
    allowNull: true,
  },
  user_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
  },
  room_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
  }
}, {
  tableName: 'room_members',
  timestamps: true,
  createdAt: false,
  updatedAt: 'last_updated_at',
});

module.exports = RoomMember;