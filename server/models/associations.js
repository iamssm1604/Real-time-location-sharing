const User = require('./User');
const Room = require('./Room');
const RoomMember = require('./RoomMember');

// One-to-Many: A User can own many Rooms
User.hasMany(Room, {
  foreignKey: 'owner_id',
  onDelete: 'CASCADE',
});
Room.belongsTo(User, {
  foreignKey: 'owner_id',
});

// Many-to-Many: Users and Rooms are linked through RoomMember
User.belongsToMany(Room, {
  through: RoomMember,
  foreignKey: 'user_id',
});
Room.belongsToMany(User, {
  through: RoomMember,
  foreignKey: 'room_id',
});

module.exports = { User, Room, RoomMember };