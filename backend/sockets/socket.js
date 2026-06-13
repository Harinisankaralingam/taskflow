const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

/**
 * Initializes Socket.io on top of the given HTTP server.
 * Each authenticated socket joins a private room named `user:<id>`
 * so that real-time task/notification events can be targeted at
 * a single user without broadcasting to everyone.
 */
const initSocket = (httpServer, corsOptions) => {
  const io = new Server(httpServer, {
    cors: corsOptions,
  });

  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error('Authentication required'));

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error('Authentication failed'));
    }
  });

  io.on('connection', (socket) => {
    socket.join(`user:${socket.userId}`);

    socket.on('disconnect', () => {
      socket.leave(`user:${socket.userId}`);
    });
  });

  return io;
};

module.exports = initSocket;
