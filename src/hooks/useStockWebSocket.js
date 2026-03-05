// src/hooks/useStockWebSocket.js
import {useEffect, useRef, useState, useCallback} from 'react';

export function useStockWebSocket(symbol) {
    const [priceData, setPriceData] = useState([]);
    const [realtimePrice, setRealtimePrice] = useState(null);
    const wsRef = useRef(null);

    useEffect(() => {
    // 连接到WebSocket
        // const ws = new WebSocket(`wss://api.example.com/ws/stocks/${symbol}`);
        const ws = new WebSocket('ws://localhost:8080');

        wsRef.current = ws;

        ws.onopen = () => {
            console.log('WebSocket connected');
            ws.send(JSON.stringify({
                action: 'subscribe',
                symbol,
            }));
        };

        ws.onmessage = event => {
            const data = JSON.parse(event.data);

            if (data.type === 'KLINE') {
                // 更新K线数据
                setPriceData(prev => {
                    const newData = [...prev, data];
                    // 只保留最近100条数据
                    return newData.slice(-100);
                });
            }
            else if (data.type === 'TICK') {
                // 实时tick数据
                setRealtimePrice(data);
            }
        };

        ws.onerror = error => {
            console.error('WebSocket error:', error);
        };

        ws.onclose = () => {
            console.log('WebSocket disconnected');
        };

        return () => {
            if (wsRef.current) {
                wsRef.current.close();
            }
        };
    }, [symbol]);

    // 获取收盘价数组
    const getClosePrices = useCallback(() => {
        return priceData.map(item => item.close);
    }, [priceData]);

    return {
        priceData,
        realtimePrice,
        getClosePrices,
        isConnected: wsRef.current?.readyState === WebSocket.OPEN,
    };
}
