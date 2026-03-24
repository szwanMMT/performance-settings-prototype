// 资源包预下载模块
function initDownloadModule() {
    restoreDownloadState();
    bindDownloadEvents();
    updateDownloadPage();
}

// 从状态恢复下载设置 UI
function restoreDownloadState() {
    const gameSwitches = document.querySelectorAll('.game-switch');
    gameSwitches.forEach((switchEl, index) => {
        if (AppState.download.games[index]) {
            switchEl.checked = AppState.download.games[index].enabled;
        }
    });
}

function bindDownloadEvents() {
    const downloadCard = document.getElementById('download-card');
    if (downloadCard) {
        downloadCard.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Download card clicked');
            showPage('download-page');
        });
    }

    const downloadBackBtn = document.getElementById('download-back-btn');
    if (downloadBackBtn) {
        downloadBackBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Download back clicked');
            showPage('main-page');
        });
    }

    const gameSwitches = document.querySelectorAll('.game-switch');
    if (gameSwitches) {
        gameSwitches.forEach((switchEl, index) => {
            switchEl.addEventListener('change', (e) => {
                if (AppState.download.games[index]) {
                    AppState.download.games[index].enabled = e.target.checked;
                    saveState();
                }
            });
        });
    }
}

function updateDownloadPage() {
    const gameListContainer = document.getElementById('game-list-container');
    const emptyState = document.getElementById('empty-state');

    if (AppState.showDownloadFallback || AppState.download.showEmptyState || AppState.download.games.length === 0) {
        if (gameListContainer) gameListContainer.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        if (gameListContainer) gameListContainer.style.display = 'block';
        if (emptyState) emptyState.style.display = 'none';
    }
}
