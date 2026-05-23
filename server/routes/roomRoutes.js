
const express = require('express');
const router = express.Router();
const { createRoom, deleteRoom, joinRoom } = require('../controllers/roomController');
const authMiddleware = require('../middleware/authMiddleware');

router.use(authMiddleware); // Protect all routes in this file

router.post('/', createRoom);
router.post('/join', joinRoom);
router.delete('/:roomId', deleteRoom);

module.exports = router;