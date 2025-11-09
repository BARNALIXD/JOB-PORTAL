import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect(userId) {
    if (this.socket?.connected) return;

    const url = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000';
    this.socket = io(url, {
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      console.log('Socket connected');
      if (userId) {
        this.socket.emit('authenticate', userId);
      }
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.listeners.clear();
    }
  }

  on(event, callback) {
    if (!this.socket) return;

    this.socket.on(event, callback);

    // Store listener for cleanup
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (!this.socket) return;

    this.socket.off(event, callback);

    // Remove from stored listeners
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event, data) {
    if (!this.socket) return;
    this.socket.emit(event, data);
  }

  // Job alerts
  subscribeToJobAlerts(preferences) {
    this.emit('subscribe-job-alerts', preferences);
  }

  // Video interview
  joinVideoRoom(roomId) {
    this.emit('join-video-room', roomId);
  }

  leaveVideoRoom(roomId) {
    this.emit('leave-video-room', roomId);
  }

  sendVideoOffer(data) {
    this.emit('video-offer', data);
  }

  sendVideoAnswer(data) {
    this.emit('video-answer', data);
  }

  sendIceCandidate(data) {
    this.emit('ice-candidate', data);
  }

  toggleVideo(roomId, enabled) {
    this.emit('toggle-video', { roomId, enabled });
  }

  toggleAudio(roomId, enabled) {
    this.emit('toggle-audio', { roomId, enabled });
  }

  // Chat
  sendMessage(data) {
    this.emit('send-message', data);
  }

  setTyping(roomId, isTyping) {
    this.emit('typing', { roomId, isTyping });
  }
}

const socketService = new SocketService();

export default socketService;
