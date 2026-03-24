// 辅助函数

// 页面切换
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    if (pages) {
        pages.forEach(page => {
            page.classList.remove('active');
        });
    }
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    AppState.currentPage = pageId.replace('-page', '');
}

// 显示/隐藏元素
function showElement(element) {
    if (typeof element === 'string') {
        element = document.getElementById(element);
    }
    if (element) {
        element.style.display = '';
    }
}

function hideElement(element) {
    if (typeof element === 'string') {
        element = document.getElementById(element);
    }
    if (element) {
        element.style.display = 'none';
    }
}

// 插值动画
function lerp(start, end, t) {
    return start * (1 - t) + end * t;
}

// 缓动函数
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}
