/* eslint-disable */
const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 9090 }, () => {
  console.log('\n======================================');
  console.log('🤖 Mock ROS Bridge Server Running!');
  console.log('Listening on ws://localhost:9090');
  console.log('======================================\n');
});

wss.on('connection', function connection(ws) {
  console.log('[ROS Bridge] Client connected! (Your Dashboard is now LIVE)');

  ws.on('message', function incoming(message) {
    try {
      const data = JSON.parse(message);
      
      // We only care about logging the movement commands published by the dashboard
      if (data.op === 'publish' && data.topic === '/cmd_vel') {
        const linearX = data.msg.linear.x;
        const angularZ = data.msg.angular.z;
        
        let action = "🛑 STOPPED";
        if (linearX > 0) action = "⬆️ MOVING FORWARD (W)";
        if (linearX < 0) action = "⬇️ REVERSING (S)";
        if (angularZ > 0) action = "⬅️ TURNING LEFT (A)";
        if (angularZ < 0) action = "➡️ TURNING RIGHT (D)";
        
        console.log(`[Robot Cmd] ${action} | Speed: v=${linearX}, ω=${angularZ}`);
      }
    } catch (e) {
      console.error('Received non-JSON message:', message);
    }
  });

  ws.on('close', () => {
    console.log('[ROS Bridge] Client disconnected.');
  });
});
