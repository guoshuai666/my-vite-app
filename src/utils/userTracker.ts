// export const sendMonitor = (params: {
//     action?: string;
//     category?: string;
//     name?: string;
//     value?: string;
// }) => {
//     console.log('🔍 sendMonitor 开始执行', params);
//     console.log('🔍 window.require 是否存在:', !!window.require);
//     console.log('🔍 window.Monitor 是否存在:', !!(window as any).Monitor);
//     console.log('🔍 window 对象:', window);

//     if (window.require) {
//         console.log('🚀 进入 require 分支');
//         try {
//             (window.require as any)(['monitor'], (Monitor: any) => {
//                 console.log('✅ require 加载 monitor 成功', Monitor);
//                 if (Monitor?.default?.trackBehavior) {
//                     Monitor.default.trackBehavior(params);
//                     console.log('📤 埋点发送成功 - require 方式');
//                 } else {
//                     console.error('❌ Monitor 结构不正确', Monitor);
//                 }
//             }, (error: any) => {
//                 console.error('❌ require 加载 monitor 失败:', error);
//             });
//         } catch (error) {
//             console.error('❌ require 执行错误:', error);
//         }
//     }
//     else if ((window as any).Monitor) {
//         console.log('🚀 进入 Monitor 分支');
//         const Monitor = (window as any).Monitor;
//         console.log('🔍 Monitor 对象:', Monitor);

//         if (Monitor?.default?.trackBehavior) {
//             Monitor.default.trackBehavior(params);
//             console.log('📤 埋点发送成功 - 直接调用方式');
//         } else {
//             console.error('❌ Monitor.default.trackBehavior 不存在');
//             console.log('🔍 Monitor 结构:', Object.keys(Monitor));
//             if (Monitor.default) {
//                 console.log('🔍 Monitor.default 结构:', Object.keys(Monitor.default));
//             }
//         }
//     } else {
//         console.log('🕐 进入轮询分支');
//         let retryCount = 0;
//         const maxRetry = 20; // 10秒超时 (20 * 500ms)

//         const timer = setInterval(() => {
//             retryCount++;
//             console.log(`🔄 轮询检查 Monitor [${retryCount}/${maxRetry}]`);

//             if ((window as any).Monitor) {
//                 console.log('✅ 轮询发现 Monitor 已加载');
//                 const Monitor = (window as any).Monitor;
//                 if (Monitor?.default?.trackBehavior) {
//                     Monitor.default.trackBehavior(params);
//                     console.log('📤 埋点发送成功 - 轮询方式');
//                 }
//                 clearInterval(timer);
//             } else if (retryCount >= maxRetry) {
//                 console.error('❌ 轮询超时，Monitor 未加载');
//                 clearInterval(timer);

//                 // 降级方案：发送到备用接口
//                 // sendFallback(params);
//             }
//         }, 500);
//     }
// };

// // // 降级方案
// // const sendFallback = (params: any) => {
// //     console.log('🔄 使用降级方案发送埋点', params);

// //     // 方案1: 发送到备用 API
// //     fetch('/api/monitor/fallback', {
// //         method: 'POST',
// //         headers: {'Content-Type': 'application/json'},
// //         body: JSON.stringify({
// //             ...params,
// //             timestamp: Date.now(),
// //             userAgent: navigator.userAgent,
// //             url: window.location.href,
// //         }),
// //     }).catch(error => {
// //         console.error('❌ 降级方案也失败了:', error);
// //     });

// //     // 方案2: 使用 image beacon
// //     const data = new URLSearchParams(params).toString();
// //     new Image().src = `/api/monitor/pixel.gif?${data}`;
// // };

// 工具函数
const generatePageViewId = (): string => {
    return `${Date.now()}${Math.random().toString(36).substr(2, 6)}`;
};

const getSessionId = (): string => {
    let sessionId = sessionStorage.getItem('siteSessionId');
    if (!sessionId) {
        sessionId = `${Date.now()}${Math.random().toString(36).substr(2, 6)}`;
        sessionStorage.setItem('siteSessionId', sessionId);
    }
    return sessionId;
};


export const sendMonitor = (params: {
    action?: string;
    category?: string;
    name?: string;
    value?: string;
}) => {
    // 直接使用图片打点，简单可靠
    const trackData = {
        type: 'behavior',
        appTag: 'console-dev',
        accountId: 'c28ca46d5bcc4d0ca466df729538fc99', // 硬编码或从配置获取
        childAccountId: '123345654543',
        baiduId: '',
        pageViewId: generatePageViewId(),
        siteSessionId: getSessionId(),
        timestamp: new Date().toISOString(),
        ...params,
    };

    const encodedData = encodeURIComponent(JSON.stringify(trackData));
    const img = new Image();
    img.src = `https://cloudtest.baidu.com/img/bh.gif?newTrackData=${encodedData}`;

    console.log('📊 埋点发送:', trackData);
};

