import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getLiveSocket(): Socket | null {
  if (socket) return socket;

  const baseUrl = (
    import.meta.env.VITE_LIVE_SOCKET_URL || 'http://localhost:8080'
  ).replace(/\/+$/, '');

  socket = io(`${baseUrl}/live`, {
    transports: ['polling', 'websocket'],
    upgrade: true,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 2000,
  });

  return socket;
}
