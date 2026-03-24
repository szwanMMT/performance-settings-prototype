// 网络加速模块
function initNetworkModule() {
    restoreNetworkState();
    bindNetworkSwitchEvents();
    updateXunyouDisplay();
    bindXunyouEvents();
}

function bindNetworkSwitchEvents() {
    const wlanSwitch = document.getElementById('wlan-switch');
    const fiveGSwitch = document.getElementById('fiveg-switch');

    if (wlanSwitch) {
        wlanSwitch.addEventListener('change', (e) => {
            AppState.network.wlanOptimization = e.target.checked;
            saveState();
        });
    }
    if (fiveGSwitch) {
        fiveGSwitch.addEventListener('change', (e) => {
            AppState.network.fiveGOptimization = e.target.checked;
            saveState();
        });
    }
}

// 从状态恢复网络设置 UI
function restoreNetworkState() {
    const wlanSwitch = document.getElementById('wlan-switch');
    const fiveGSwitch = document.getElementById('fiveg-switch');

    if (wlanSwitch) {
        wlanSwitch.checked = AppState.network.wlanOptimization;
    }
    if (fiveGSwitch) {
        fiveGSwitch.checked = AppState.network.fiveGOptimization;
    }
}

function updateXunyouDisplay() {
    const state = AppState.xunyou.state;
    const badge = document.getElementById('xunyou-status-badge');
    const desc = document.getElementById('xunyou-desc');
    const expiry = document.getElementById('xunyou-expiry');
    const actionBtn = document.getElementById('xunyou-action-btn');
    const toggle = document.getElementById('xunyou-toggle');
    const xunyouSwitch = document.getElementById('xunyou-switch');

    switch (state) {
        case 'not_logged_in':
            if (badge) badge.style.display = 'none';
            if (desc) desc.textContent = '由迅游加速提供支持，提高网络稳定性';
            if (expiry) expiry.style.display = 'none';
            if (actionBtn) {
                actionBtn.style.display = 'block';
                actionBtn.textContent = '登录';
                actionBtn.className = 'action-btn';
            }
            if (toggle) toggle.style.display = 'none';
            break;

        case 'logged_in_not_activated':
            if (badge) badge.style.display = 'none';
            if (desc) desc.textContent = '由迅游加速提供支持，提高网络稳定性';
            if (expiry) expiry.style.display = 'none';
            if (actionBtn) {
                actionBtn.style.display = 'block';
                actionBtn.textContent = '开通';
                actionBtn.className = 'action-btn primary';
            }
            if (toggle) toggle.style.display = 'none';
            break;

        case 'activated':
            if (badge) {
                badge.style.display = 'inline-block';
                badge.textContent = '已开通';
                badge.className = 'status-badge';
            }
            if (desc) desc.textContent = '';
            if (expiry) {
                expiry.style.display = 'block';
                expiry.textContent = AppState.xunyou.expiryDate + ' 到期';
            }
            if (actionBtn) actionBtn.style.display = 'none';
            if (toggle) toggle.style.display = 'inline-block';
            if (xunyouSwitch) xunyouSwitch.checked = AppState.xunyou.isAccelerating;
            break;

        case 'expired':
            if (badge) {
                badge.style.display = 'inline-block';
                badge.textContent = '已到期';
                badge.className = 'status-badge expired';
            }
            if (desc) desc.textContent = '已于' + AppState.xunyou.expiryDate + '到期';
            if (expiry) expiry.style.display = 'none';
            if (actionBtn) {
                actionBtn.style.display = 'block';
                actionBtn.textContent = '续费';
                actionBtn.className = 'action-btn primary';
            }
            if (toggle) toggle.style.display = 'none';
            break;
    }
}

function bindXunyouEvents() {
    const actionBtn = document.getElementById('xunyou-action-btn');
    const expiry = document.getElementById('xunyou-expiry');
    const xunyouSwitch = document.getElementById('xunyou-switch');
    const firstCTACancel = document.getElementById('first-cta-cancel');
    const firstCTAConfirm = document.getElementById('first-cta-confirm');
    const secondCTACancel = document.getElementById('second-cta-cancel');
    const secondCTAConfirm = document.getElementById('second-cta-confirm');

    if (actionBtn) {
        actionBtn.addEventListener('click', handleXunyouAction);
    }
    if (expiry) {
        expiry.addEventListener('click', goToXunyouH5);
    }
    if (xunyouSwitch) {
        xunyouSwitch.addEventListener('change', (e) => {
            AppState.xunyou.isAccelerating = e.target.checked;
            saveState();
        });
    }
    if (firstCTACancel) {
        firstCTACancel.addEventListener('click', () => hideAllPopups());
    }
    if (firstCTAConfirm) {
        firstCTAConfirm.addEventListener('click', handleFirstCTAConfirm);
    }
    if (secondCTACancel) {
        secondCTACancel.addEventListener('click', () => hideAllPopups());
    }
    if (secondCTAConfirm) {
        secondCTAConfirm.addEventListener('click', handleSecondCTAConfirm);
    }
}

function handleXunyouAction() {
    const state = AppState.xunyou.state;

    if (state === 'not_logged_in') {
        AppState.xunyou.state = 'logged_in_not_activated';
        updateXunyouDisplay();
        saveState();
    } else if (state === 'logged_in_not_activated' || state === 'expired') {
        showPopup('first-cta-popup');
    }
}

function handleFirstCTAConfirm() {
    const checkbox = document.getElementById('privacy-checkbox');

    if (checkbox && checkbox.checked) {
        hideAllPopups();
        completeActivation();
    } else {
        hidePopup('first-cta-popup');
        showPopup('second-cta-popup');
    }
}

function handleSecondCTAConfirm() {
    hideAllPopups();
    completeActivation();
}

function completeActivation() {
    const checkbox = document.getElementById('privacy-checkbox');
    if (checkbox) {
        checkbox.checked = true;
    }
    AppState.xunyou.state = 'activated';
    AppState.xunyou.isAccelerating = true;
    updateXunyouDisplay();
    saveState();
}

function goToXunyouH5() {
    showPage('xunyou-page');
}
