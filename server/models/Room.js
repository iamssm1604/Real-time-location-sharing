const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Room = sequelize.define('Room', {
  room_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  },
  room_name: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  room_code: {
    type: DataTypes.STRING(10),
    allowNull: false,
    unique: true,
  },
  owner_id: {
    type: DataTypes.INTEGER.UNSIGNED,
    allowNull: false,
  },
}, {
  tableName: 'rooms',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Room;