import { io } from 'socket.io-client';

const SOCKET_URL = 'http://10.0.2.2:5000';

class SocketService {
    constructor() {
        this.socket = null;
    }

    connect() {
        if (!this.socket) {
            this.socket = io(SOCKET_URL, {
                transports: ['websocket'],
                reconnection: true,
            });

            this.socket.on('connect', () => {
                console.log('Socket connected:', this.socket.id);
            });

            this.socket.on('disconnect', () => {
                console.log('Socket disconnected');
            });
        }
    }

    joinRoom(roomId) {
        if (this.socket) {
            this.socket.emit('joinRoom', roomId);
        }
    }

    leaveRoom(roomId) {
        if (this.socket) {
            this.socket.emit('leaveRoom', roomId);
        }
    }

    on(event, cb) {
        if (this.socket) {
            this.socket.on(event, cb);
        }
    }

    off(event) {
        if (this.socket) {
            this.socket.off(event);
        }
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }
}

export default new SocketService();
