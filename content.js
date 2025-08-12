// content.js
console.log('[Refresh Confirmation Extension] Script injected');

let refreshRequested = false;

function confirmRefresh(e) {
  if (!refreshRequested) {
    const msg = 'Are you sure you want to refresh this page?';
    if (e.type === 'beforeunload') {
      // For all browsers, just set returnValue
      e.returnValue = msg;
      return msg;
    } else {
      e.preventDefault();
      if (window.confirm(msg)) {
        refreshRequested = true;
        location.reload();
      }
    }
  }
}

// Intercept F5 and Ctrl/Cmd+R
function keyHandler(e) {
  // F5
  if (e.code === 'F5') {
    confirmRefresh(e);
  }
  // Ctrl+R or Cmd+R
  if (
    (e.key === 'r' || e.key === 'R') &&
    (e.ctrlKey || e.metaKey)
  ) {
    confirmRefresh(e);
  }
}

document.addEventListener('keydown', keyHandler, true);

// Intercept browser/tab refresh/close
window.addEventListener('beforeunload', confirmRefresh, false);
