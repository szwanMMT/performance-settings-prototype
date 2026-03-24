// 全局状态管理
const AppState = {
    // 迅游加速状态
    xunyou: {
        state: 'not_logged_in', // not_logged_in, logged_in_not_activated, activated, expired
        isAccelerating: false,
        expiryDate: '2026/03/26 17:56'
    },

    // 网络优化
    network: {
        wlanOptimization: true,
        fiveGOptimization: true
    },

    // 免打扰
    dnd: {
        autoHandsfree: true,
        noInterrupt: true
    },

    // GPU设置
    gpu: {
        mode: 'default', // default, powersave, balanced, high, custom
        values: {
            default: { quality: 0.8, fps: 1, battery: 0.4 },
            powersave: { quality: 0.3, fps: 0.3, battery: 1 },
            balanced: { quality: 0.6, fps: 0.6, battery: 0.6 },
            high: { quality: 1, fps: 1, battery: 0.3 },
            custom: { quality: 0.8, fps: 1, battery: 0.4 }
        },
        customSettings: {
            fps: 3, // 0:30, 1:60, 2:90, 3:120, 4:默认
            resolution: 'default',
            msaa: 2, // 0:关闭, 1:2x, 2:4x, 3:8x
            anisotropic: 2, // 0-4
            texture: 1, // 0-2
            mipmap: 1, // 0-2
            gfxOpt: true,
            multiThread: true,
            vrs: false
        }
    },

    // 资源包预下载
    download: {
        games: [
            { name: '王者荣耀', enabled: true },
            { name: '第五人格', enabled: true },
            { name: '超自然行动组组组组组...', enabled: false }
        ],
        showEmptyState: false
    },

    // 老版GT标识
    isOldGT: false,

    // 下载页兜底状态
    showDownloadFallback: false,

    // 当前页面
    currentPage: 'main'
};

// 保存状态到localStorage
function saveState() {
    try {
        localStorage.setItem('performanceSettingsState', JSON.stringify(AppState));
    } catch (e) {
        console.warn('Could not save state:', e);
    }
}

// 深合并：保留默认值中新增的嵌套字段
function deepMerge(target, source) {
    for (const key of Object.keys(source)) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])
            && target[key] && typeof target[key] === 'object' && !Array.isArray(target[key])) {
            deepMerge(target[key], source[key]);
        } else {
            target[key] = source[key];
        }
    }
    return target;
}

// 从localStorage加载状态
function loadState() {
    try {
        const saved = localStorage.getItem('performanceSettingsState');
        if (saved) {
            const parsed = JSON.parse(saved);
            deepMerge(AppState, parsed);
        }
    } catch (e) {
        console.warn('Could not load state:', e);
    }
}
