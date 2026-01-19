const io = require('socket.io-client');

const socket = io('http://localhost:8080', {
  transportOptions: {
    polling: {
      extraHeaders: {
        apikey: 'R8fe6Z2cidmIxEgPBpzQBKUK0Sk1iqqn'
      }
    }
  },
  query: {
    apikey: 'R8fe6Z2cidmIxEgPBpzQBKUK0Sk1iqqn'
  }
});

socket.on('connect', () => {
  console.log('Connected to WebSocket!');
  socket.disconnect();
  process.exit(0);
});

socket.on('connect_error', (err) => {
  console.error('Connection Error:', err.message);
  // Verify if it's an auth error
  console.error('Details:', JSON.stringify(err));
  process.exit(1);
});

console.log('Attempting to connect...');
