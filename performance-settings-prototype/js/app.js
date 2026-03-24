// 主应用入口
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    initApp();
    initDebugConsole();
});

function initApp() {
    initNetworkModule();
    initDNDModule();
    initGPUModule();
    initDownloadModule();
    bindGlobalEvents();
    bindOverlayClick();
    applyOldGT();
    updateDebugStatus();
}

function bindGlobalEvents() {
    const mainBackBtn = document.getElementById('main-back-btn');
    if (mainBackBtn) {
        mainBackBtn.addEventListener('click', () => {
            console.log('Back to GS homepage');
        });
    }

    const xunyouBackBtn = document.getElementById('xunyou-back-btn');
    if (xunyouBackBtn) {
        xunyouBackBtn.addEventListener('click', () => {
            showPage('main-page');
        });
    }
}

function applyOldGT() {
    const dndModule = document.getElementById('dnd-module');
    const otherModule = document.getElementById('other-module');

    if (AppState.isOldGT) {
        if (dndModule) dndModule.classList.add('hidden');
        if (otherModule) otherModule.classList.add('hidden');
    } else {
        if (dndModule) dndModule.classList.remove('hidden');
        if (otherModule) otherModule.classList.remove('hidden');
    }
}

function toggleOldGTDemo() {
    AppState.isOldGT = !AppState.isOldGT;
    applyOldGT();
    saveState();
    updateDebugStatus();
    console.log('Old GT mode:', AppState.isOldGT);
}

function resetToInitialState() {
    localStorage.removeItem('performanceSettingsState');

    // 重置状态
    AppState.xunyou = {
        state: 'not_logged_in',
        isAccelerating: false,
        expiryDate: '2026/03/26 17:56'
    };

    AppState.network = {
        wlanOptimization: true,
        fiveGOptimization: true
    };

    AppState.dnd = {
        autoHandsfree: true,
        noInterrupt: true
    };

    AppState.gpu = {
        mode: 'default',
        values: {
            default: { quality: 0.8, fps: 1, battery: 0.4 },
            powersave: { quality: 0.3, fps: 0.3, battery: 1 },
            balanced: { quality: 0.6, fps: 0.6, battery: 0.6 },
            high: { quality: 1, fps: 1, battery: 0.3 },
            custom: { quality: 0.8, fps: 1, battery: 0.4 }
        },
        customSettings: {
            fps: 3,
            resolution: 'default',
            msaa: 2,
            anisotropic: 2,
            texture: 1,
            mipmap: 1,
            gfxOpt: true,
            multiThread: true,
            vrs: false
        }
    };

    AppState.download = {
        games: [
            { name: '王者荣耀', enabled: true },
            { name: '第五人格', enabled: true },
            { name: '超自然行动组组组组组...', enabled: false }
        ],
        showEmptyState: false
    };

    AppState.isOldGT = false;
    AppState.showDownloadFallback = false;
    AppState.currentPage = 'main';

    // 重置 UI
    const privacyCheckbox = document.getElementById('privacy-checkbox');
    if (privacyCheckbox) {
        privacyCheckbox.checked = false;
    }

    showPage('main-page');

    // 调用各模块的状态恢复函数来重置 UI
    if (typeof updateXunyouDisplay === 'function') {
        updateXunyouDisplay();
    }
    applyOldGT();

    // 重置雷达图
    if (typeof radarChart !== 'undefined' && radarChart) {
        radarChart.currentValues = { ...AppState.gpu.values.default };
        radarChart.targetValues = { ...AppState.gpu.values.default };
        radarChart.draw();
    }

    // 重置 GPU 模式
    if (typeof updateGPUMode === 'function') {
        updateGPUMode('default');
    }

    // 重置所有开关
    if (typeof restoreNetworkState === 'function') {
        restoreNetworkState();
    }
    if (typeof restoreDNDState === 'function') {
        restoreDNDState();
    }
    if (typeof restoreGPUState === 'function') {
        restoreGPUState();
    }
    if (typeof restoreDownloadState === 'function') {
        restoreDownloadState();
    }

    updateDebugStatus();

    console.log('State reset to initial');
}

function initDebugConsole() {
    const debugToggle = document.getElementById('debug-toggle');
    const debugPanel = document.getElementById('debug-panel');
    const resetBtn = document.getElementById('reset-state-btn');
    const toggleOldGTBtn = document.getElementById('toggle-oldgt-btn');
    const toggleFallbackBtn = document.getElementById('toggle-fallback-btn');

    console.log('Initializing debug console...');
    console.log('debugToggle:', debugToggle);
    console.log('debugPanel:', debugPanel);

    if (debugToggle) {
        debugToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Debug toggle clicked');
            if (debugPanel) {
                const isShowing = debugPanel.style.display === 'block';
                if (isShowing) {
                    debugPanel.style.display = 'none';
                } else {
                    debugPanel.style.display = 'block';
                }
                console.log('Debug panel display toggled, now:', debugPanel.style.display);
            }
        });
    }

    if (debugPanel) {
        debugPanel.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            resetToInitialState();
        });
    }

    if (toggleOldGTBtn) {
        toggleOldGTBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleOldGTDemo();
        });
    }

    if (toggleFallbackBtn) {
        toggleFallbackBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleDownloadFallback();
        });
    }
}

function bindOverlayClick() {
    document.addEventListener('click', (e) => {
        const debugPanel = document.getElementById('debug-panel');
        const debugConsole = document.getElementById('debug-console');
        if (debugPanel && debugPanel.style.display === 'block') {
            if (!debugConsole || !debugConsole.contains(e.target)) {
                debugPanel.style.display = 'none';
            }
        }
    });
}

function toggleDownloadFallback() {
    AppState.showDownloadFallback = !AppState.showDownloadFallback;
    saveState();
    if (typeof updateDownloadPage === 'function') {
        updateDownloadPage();
    }
    updateDebugStatus();
    console.log('Download fallback toggled:', AppState.showDownloadFallback);
}

function updateDebugStatus() {
    const statusEl = document.getElementById('debug-status');
    if (statusEl) {
        statusEl.innerHTML = `
            <div>迅游状态: ${AppState.xunyou.state}</div>
            <div>老版GT: ${AppState.isOldGT ? '开启' : '关闭'}</div>
            <div>GPU模式: ${AppState.gpu.mode}</div>
            <div>下载兜底: ${AppState.showDownloadFallback ? '开启' : '关闭'}</div>
        `;
    }
}

console.log('Performance Settings Prototype loaded');
