require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectDB, sequelize } = require('./config/database');
require('./models/associations');
const { Server } = require("socket.io");
const initializeSocket = require('./socket');

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // Your React client's URL
    methods: ["GET", "POST"]
  }
});

initializeSocket(io);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await sequelize.sync();
  console.log("Database synchronized.");
  server.listen(PORT, () => console.log(`Server started on port ${PORT}`));
};

startServer();