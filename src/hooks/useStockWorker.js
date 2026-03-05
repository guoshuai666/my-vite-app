// src/hooks/useStockWorker.js
import {useEffect, useRef} from 'react';

export function useStockWorker() {
    const workerRef = useRef(null);

    useEffect(() => {
    // Vite中这样创建Worker
        workerRef.current = new Worker(
            new URL('../workers/stockWorker.js', import.meta.url),
            {type: 'module'}
        );

        return () => {
            if (workerRef.current) {
                workerRef.current.terminate();
            }
        };
    }, []);

    const calculateMACD = prices => {
        return new Promise(resolve => {
            if (!workerRef.current) {
                return;}

            workerRef.current.onmessage = e => {
                if (e.data.type === 'MACD_RESULT') {
                    resolve(e.data.data);
                }
            };

            workerRef.current.postMessage({
                type: 'CALCULATE_MACD',
                data: {prices},
            });
        });
    };

    return {calculateMACD};
}
