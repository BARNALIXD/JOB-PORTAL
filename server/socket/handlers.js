export const setupSocketHandlers = (io) => {
  // Store connected users
  const connectedUsers = new Map();

  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Authenticate and join user room
    socket.on('authenticate', (userId) => {
      socket.userId = userId;
      socket.join(userId);
      connectedUsers.set(userId, socket.id);
      console.log(`User ${userId} authenticated and joined room`);
    });

    // Job alerts subscription
    socket.on('subscribe-job-alerts', (preferences) => {
      const { categories, jobTypes, locations } = preferences;

      if (categories && categories.length > 0) {
        categories.forEach(category => {
          socket.join(`category:${category}`);
        });
      }

      if (jobTypes && jobTypes.length > 0) {
        jobTypes.forEach(type => {
          socket.join(`jobType:${type}`);
        });
      }

      if (locations && locations.length > 0) {
        locations.forEach(location => {
          socket.join(`location:${location}`);
        });
      }

      socket.emit('subscribed', { success: true });
    });

    // Video interview signaling
    socket.on('join-video-room', (roomId) => {
      socket.join(roomId);
      socket.to(roomId).emit('user-joined', {
        userId: socket.userId,
        socketId: socket.id
      });
      console.log(`User ${socket.userId} joined video room ${roomId}`);
    });

    socket.on('video-offer', ({ roomId, offer, to }) => {
      io.to(to).emit('video-offer', {
        offer,
        from: socket.id
      });
    });

    socket.on('video-answer', ({ roomId, answer, to }) => {
      io.to(to).emit('video-answer', {
        answer,
        from: socket.id
      });
    });

    socket.on('ice-candidate', ({ roomId, candidate, to }) => {
      io.to(to).emit('ice-candidate', {
        candidate,
        from: socket.id
      });
    });

    socket.on('toggle-video', ({ roomId, enabled }) => {
      socket.to(roomId).emit('peer-video-toggle', {
        userId: socket.userId,
        enabled
      });
    });

    socket.on('toggle-audio', ({ roomId, enabled }) => {
      socket.to(roomId).emit('peer-audio-toggle', {
        userId: socket.userId,
        enabled
      });
    });

    socket.on('leave-video-room', (roomId) => {
      socket.to(roomId).emit('user-left', {
        userId: socket.userId,
        socketId: socket.id
      });
      socket.leave(roomId);
      console.log(`User ${socket.userId} left video room ${roomId}`);
    });

    // Chat messages (for interview chat)
    socket.on('send-message', ({ roomId, message, to }) => {
      const messageData = {
        from: socket.userId,
        message,
        timestamp: new Date()
      };

      if (to) {
        io.to(to).emit('receive-message', messageData);
      } else {
        socket.to(roomId).emit('receive-message', messageData);
      }
    });

    // Typing indicator
    socket.on('typing', ({ roomId, isTyping }) => {
      socket.to(roomId).emit('user-typing', {
        userId: socket.userId,
        isTyping
      });
    });

    // Mark notification as read
    socket.on('mark-notification-read', (notificationId) => {
      // This would typically update the database
      socket.emit('notification-marked-read', { notificationId });
    });

    // Online status
    socket.on('update-status', (status) => {
      socket.broadcast.emit('user-status-change', {
        userId: socket.userId,
        status
      });
    });

    // Disconnect handler
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
      if (socket.userId) {
        connectedUsers.delete(socket.userId);
        socket.broadcast.emit('user-offline', {
          userId: socket.userId
        });
      }
    });
  });

  // Helper function to emit to specific user
  io.emitToUser = (userId, event, data) => {
    const socketId = connectedUsers.get(userId);
    if (socketId) {
      io.to(userId).emit(event, data);
      return true;
    }
    return false;
  };

  return io;
};
