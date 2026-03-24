// GPU设置模块
function initGPUModule() {
    initRadarChart();
    restoreGPUState();
    bindGPUEvents();
    updateGPUMode(AppState.gpu.mode);
}

// 从状态恢复 GPU 设置 UI
function restoreGPUState() {
    const fpsSlider = document.getElementById('fps-slider');
    const msaaSlider = document.getElementById('msaa-slider');
    const afSlider = document.getElementById('af-slider');
    const textureSlider = document.getElementById('texture-slider');
    const mipmapSlider = document.getElementById('mipmap-slider');
    const gfxOptSwitch = document.getElementById('gfx-opt-switch');
    const multiThreadSwitch = document.getElementById('multi-thread-switch');
    const vrsSwitch = document.getElementById('vrs-switch');
    const resolutionRadios = document.querySelectorAll('input[name="resolution"]');

    if (fpsSlider) {
        fpsSlider.value = AppState.gpu.customSettings.fps;
    }
    if (msaaSlider) {
        msaaSlider.value = AppState.gpu.customSettings.msaa;
    }
    if (afSlider) {
        afSlider.value = AppState.gpu.customSettings.anisotropic;
    }
    if (textureSlider) {
        textureSlider.value = AppState.gpu.customSettings.texture;
    }
    if (mipmapSlider) {
        mipmapSlider.value = AppState.gpu.customSettings.mipmap;
    }
    if (gfxOptSwitch) {
        gfxOptSwitch.checked = AppState.gpu.customSettings.gfxOpt;
    }
    if (multiThreadSwitch) {
        multiThreadSwitch.checked = AppState.gpu.customSettings.multiThread;
    }
    if (vrsSwitch) {
        vrsSwitch.checked = AppState.gpu.customSettings.vrs;
    }
    if (resolutionRadios) {
        resolutionRadios.forEach(radio => {
            radio.checked = (radio.value === AppState.gpu.customSettings.resolution);
        });
    }
}

function bindGPUEvents() {
    const presetBtns = document.querySelectorAll('.preset-btn');
    if (presetBtns) {
        presetBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const mode = btn.dataset.mode;
                console.log('Switching to mode:', mode);
                switchGPUMode(mode);
            });
        });
    }

    const fpsSlider = document.getElementById('fps-slider');
    const msaaSlider = document.getElementById('msaa-slider');
    const afSlider = document.getElementById('af-slider');
    const textureSlider = document.getElementById('texture-slider');
    const mipmapSlider = document.getElementById('mipmap-slider');

    if (fpsSlider) {
        fpsSlider.addEventListener('input', (e) => {
            AppState.gpu.customSettings.fps = parseInt(e.target.value);
            saveState();
        });
    }

    if (msaaSlider) {
        msaaSlider.addEventListener('input', (e) => {
            AppState.gpu.customSettings.msaa = parseInt(e.target.value);
            saveState();
        });
    }

    if (afSlider) {
        afSlider.addEventListener('input', (e) => {
            AppState.gpu.customSettings.anisotropic = parseInt(e.target.value);
            saveState();
        });
    }

    if (textureSlider) {
        textureSlider.addEventListener('input', (e) => {
            AppState.gpu.customSettings.texture = parseInt(e.target.value);
            saveState();
        });
    }

    if (mipmapSlider) {
        mipmapSlider.addEventListener('input', (e) => {
            AppState.gpu.customSettings.mipmap = parseInt(e.target.value);
            saveState();
        });
    }

    const gfxOptSwitch = document.getElementById('gfx-opt-switch');
    const multiThreadSwitch = document.getElementById('multi-thread-switch');
    const vrsSwitch = document.getElementById('vrs-switch');

    if (gfxOptSwitch) {
        gfxOptSwitch.addEventListener('change', (e) => {
            AppState.gpu.customSettings.gfxOpt = e.target.checked;
            saveState();
        });
    }

    if (multiThreadSwitch) {
        multiThreadSwitch.addEventListener('change', (e) => {
            AppState.gpu.customSettings.multiThread = e.target.checked;
            saveState();
        });
    }

    if (vrsSwitch) {
        vrsSwitch.addEventListener('change', (e) => {
            AppState.gpu.customSettings.vrs = e.target.checked;
            saveState();
        });
    }

    const resolutionRadios = document.querySelectorAll('input[name="resolution"]');
    if (resolutionRadios) {
        resolutionRadios.forEach(radio => {
            radio.addEventListener('change', (e) => {
                AppState.gpu.customSettings.resolution = e.target.value;
                saveState();
            });
        });
    }
}

function switchGPUMode(mode) {
    console.log('switchGPUMode called with:', mode);
    if (mode !== 'custom') {
        AppState.gpu.values.custom = { ...AppState.gpu.values[mode] };
    }
    AppState.gpu.mode = mode;
    updateGPUMode(mode);
    saveState();
}

function updateGPUMode(mode) {
    console.log('updateGPUMode called with:', mode);
    const presetBtns = document.querySelectorAll('.preset-btn');
    presetBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.mode === mode) {
            btn.classList.add('active');
        }
    });

    const radarContainer = document.getElementById('radar-container');
    const customSettings = document.getElementById('custom-settings');
    const gpuTips = document.getElementById('gpu-tips');

    if (mode === 'custom') {
        if (radarContainer) radarContainer.style.display = 'none';
        if (gpuTips) gpuTips.style.display = 'none';
        if (customSettings) customSettings.style.display = 'block';
    } else {
        if (radarContainer) radarContainer.style.display = 'flex';
        if (gpuTips) gpuTips.style.display = 'block';
        if (customSettings) customSettings.style.display = 'none';
        updateRadarChart(mode);
    }
}
