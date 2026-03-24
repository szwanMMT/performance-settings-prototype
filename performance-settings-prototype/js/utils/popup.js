// 弹窗组件
function showPopup(popupId) {
    const overlay = document.getElementById('overlay');
    const popup = document.getElementById(popupId);
    if (overlay) overlay.style.display = 'block';
    if (popup) popup.style.display = 'block';
}

function hidePopup(popupId) {
    const overlay = document.getElementById('overlay');
    const popup = document.getElementById(popupId);
    if (overlay) overlay.style.display = 'none';
    if (popup) popup.style.display = 'none';
}

function hideAllPopups() {
    const overlay = document.getElementById('overlay');
    const firstCTAPopup = document.getElementById('first-cta-popup');
    const secondCTAPopup = document.getElementById('second-cta-popup');
    if (overlay) overlay.style.display = 'none';
    if (firstCTAPopup) firstCTAPopup.style.display = 'none';
    if (secondCTAPopup) secondCTAPopup.style.display = 'none';
}
