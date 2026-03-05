// src/workers/stockWorker.js

// eslint-disable-next-line import/unambiguous
self.onmessage = function (e) {
    const {type, data} = e.data;

    if (type === 'CALCULATE_MACD') {
        const result = calculateMACD(data.prices);
        self.postMessage({
            type: 'MACD_RESULT',
            data: result,
        });
    }
};

// 简化MACD计算
function calculateMACD(prices) {
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    const dif = ema12.map((e, i) => e - ema26[i]);
    const dea = calculateEMA(dif, 9);
    const macd = dif.map((d, i) => (d - dea[i]) * 2);

    return {
        dif: dif[dif.length - 1],
        dea: dea[dea.length - 1],
        macd: macd[macd.length - 1],
    };
}

function calculateEMA(data, period) {
    const k = 2 / (period + 1);
    const ema = [data[0]];
    for (let i = 1; i < data.length; i++) {
        ema[i] = data[i] * k + ema[i - 1] * (1 - k);
    }
    return ema;
}
