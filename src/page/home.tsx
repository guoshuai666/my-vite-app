import {Button} from 'antd';
import {useUserStore} from '@/store/useUserStore';
import './pages.module.scss';
import A from '@components/a';

function Home() {
    const isLoggedIn = useUserStore(state => state.isLoggedIn);

    console.log(isLoggedIn);

    // const increment = useStore(state => state.increment);

    return (
        <div className="App">
            <Button type="primary">Button</Button>
            {isLoggedIn.toString()}
            <A />
        </div>
    );
}

export default Home;

// src/components/StockIndicator.jsx
// import React, { useState, useEffect } from 'react';
// import { useStockWebSocket } from '../hooks/useStockWebSocket';
// import { useStockWorker } from '../hooks/useStockWorker';

// function StockIndicator({ symbol = '000001' }) {
//   const { priceData, getClosePrices, isConnected } = useStockWebSocket(symbol);
//   const { calculateMACD } = useStockWorker();
//   const [indicators, setIndicators] = useState(null);
//   const [loading, setLoading] = useState(false);

//   // 当价格数据变化时计算指标
//   useEffect(() => {
//     const prices = getClosePrices();
//     if (prices.length >= 26) { // MACD最少需要26个数据点
//       calculateIndicators(prices);
//     }
//   }, [priceData]);

//   const calculateIndicators = async (prices) => {
//     setLoading(true);
//     try {
//       const macdResult = await calculateMACD(prices);
//       setIndicators({
//         macd: macdResult,
//         timestamp: new Date().toLocaleTimeString()
//       });
//     } catch (error) {
//       console.error('计算失败:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>股票指标计算 - {symbol}</h2>

//       <div style={{ marginBottom: '20px' }}>
//         连接状态: {isConnected ? '✅ 已连接' : '❌ 断开'}
//         数据量: {priceData.length} 条
//       </div>

//       {loading ? (
//         <div>计算中...</div>
//       ) : indicators ? (
//         <div style={{
//           background: '#f5f5f5',
//           padding: '15px',
//           borderRadius: '8px'
//         }}>
//           <h3>MACD指标</h3>
//           <div>DIF: {indicators.macd.dif.toFixed(4)}</div>
//           <div>DEA: {indicators.macd.dea.toFixed(4)}</div>
//           <div>MACD: {indicators.macd.macd.toFixed(4)}</div>
//           <div style={{ fontSize: '12px', color: '#666' }}>
//             更新时间: {indicators.timestamp}
//           </div>
//         </div>
//       ) : (
//         <div>等待数据...</div>
//       )}

//       <div style={{ marginTop: '20px' }}>
//         <h4>最新价格数据:</h4>
//         <ul style={{ maxHeight: '200px', overflow: 'auto' }}>
//           {priceData.slice(-5).map((item, index) => (
//             <li key={index}>
//               时间: {item.time} -
//               开: {item.open} 高: {item.high}
//               低: {item.low} 收: {item.close}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   );
// }

// export default StockIndicator;
