// 免打扰模块
function initDNDModule() {
    restoreDNDState();
    bindDNDEvents();
}

// 从状态恢复免打扰设置 UI
function restoreDNDState() {
    const handsfreeSwitch = document.getElementById('handsfree-switch');
    const noInterruptSwitch = document.getElementById('no-interrupt-switch');

    if (handsfreeSwitch) {
        handsfreeSwitch.checked = AppState.dnd.autoHandsfree;
    }
    if (noInterruptSwitch) {
        noInterruptSwitch.checked = AppState.dnd.noInterrupt;
    }
}

function bindDNDEvents() {
    const handsfreeSwitch = document.getElementById('handsfree-switch');
    const noInterruptSwitch = document.getElementById('no-interrupt-switch');
    if (handsfreeSwitch) {
        handsfreeSwitch.addEventListener('change', (e) => {
            AppState.dnd.autoHandsfree = e.target.checked;
            saveState();
        });
    }

    if (noInterruptSwitch) {
        noInterruptSwitch.addEventListener('change', (e) => {
            AppState.dnd.noInterrupt = e.target.checked;
            saveState();
        });
    }

}
