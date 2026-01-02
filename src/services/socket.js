import { connect, io } from 'socket.io-client';
const socketUrk = import.meta.env.VITE_SOCKET_URL;
export const socket = io(socketUrk, {
  transports: ["polling"],  // force polling only
});

