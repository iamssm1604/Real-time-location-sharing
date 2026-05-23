const { Room, RoomMember } = require('../models/associations');
const { customAlphabet } = require('nanoid');
const generateRoomCode = customAlphabet('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', 6);

exports.createRoom = async (req, res) => {
  const { room_name } = req.body;
  const owner_id = req.user.id;
  try {
    const room = await Room.create({
      room_name,
      room_code: generateRoomCode(),
      owner_id,
    });
    await RoomMember.create({ user_id: owner_id, room_id: room.room_id });
    res.status(201).json(room);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.joinRoom = async (req, res) => {
  const { roomCode } = req.body;
  const userId = req.user.id;
  try {
    const room = await Room.findOne({ where: { room_code: roomCode } });
    if (!room) {
      return res.status(404).json({ msg: 'Room not found' });
    }
    const [member, created] = await RoomMember.findOrCreate({
        where: { user_id: userId, room_id: room.room_id }
    });
    res.json(room);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

exports.deleteRoom = async (req, res) => {
  try {
    const room = await Room.findByPk(req.params.roomId);
    if (!room) {
      return res.status(404).json({ msg: 'Room not found' });
    }
    if (room.owner_id !== req.user.id) {
      return res.status(401).json({ msg: 'User not authorized' });
    }
    await room.destroy();
    res.json({ msg: 'Room removed' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};