// mock-server.js（开发环境模拟数据）
// eslint-disable-next-line import/unambiguous, import/no-commonjs
const WebSocket = require('ws');

const wss = new WebSocket.Server({port: 8080});

wss.on('connection', ws => {
    console.log('Client connected');

    // 模拟发送K线数据
    let basePrice = 100;
    const interval = setInterval(() => {
        const open = basePrice;
        const high = open + Math.random() * 2;
        const low = open - Math.random() * 2;
        const close = low + Math.random() * (high - low);

        ws.send(JSON.stringify({
            type: 'KLINE',
            time: new Date().toISOString(),
            open: parseFloat(open.toFixed(2)),
            high: parseFloat(high.toFixed(2)),
            low: parseFloat(low.toFixed(2)),
            close: parseFloat(close.toFixed(2)),
            volume: Math.floor(Math.random() * 10000),
        }));

        // 更新基准价
        basePrice = close;
    }, 1000); // 每秒发送一次

    ws.on('close', () => {
        console.log('Client disconnected');
        clearInterval(interval);
    });
});

console.log('WebSocket server running on ws://localhost:8080');
