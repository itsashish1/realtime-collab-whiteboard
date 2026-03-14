import { WebSocketServer } from 'ws';
const wss = new WebSocketServer({ port: 8080 });
const rooms = new Map(); // roomId -> { clients:Set, history:Array }
function ensureRoom(id) {
  if (!rooms.has(id)) rooms.set(id, { clients: new Set(), history: [] });
  return rooms.get(id);
}
wss.on('connection', (socket) => {
  let roomId = null;
  socket.on('message', (raw) => {
    const msg = JSON.parse(raw.toString());
    if (msg.type === 'join') {
      roomId = msg.roomId || 'default';
      const room = ensureRoom(roomId);
      room.clients.add(socket);
      socket.send(JSON.stringify({ type: 'history', payload: room.history }));
      return;
    }
    if (!roomId) return;
    const room = ensureRoom(roomId);
    if (msg.type === 'draw') room.history.push(msg.payload);
    if (msg.type === 'clear') room.history = [];
    for (const client of room.clients) {
      if (client.readyState === 1 && client !== socket) {
        client.send(JSON.stringify(msg));
      }
    }
  });
  socket.on('close', () => {
    if (!roomId) return;
    const room = rooms.get(roomId);
    room?.clients.delete(socket);
  });
});
console.log('Whiteboard WS server running on ws://localhost:8080');
