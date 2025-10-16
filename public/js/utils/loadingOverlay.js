
export function showLoading() {
  console.log("Show loading overlay");
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.style.display = 'flex';
  }
  
  export function hideLoading() {
    console.log("Hide loading overlay");
    const overlay = document.getElementById('loading-overlay');
    if (overlay) overlay.style.display = 'none';
  }

// Button loading effect storage
const buttonIntervals = new Map();

/**
 * Start animated loading effect on a button
 * @param {HTMLElement|string} button - Button element or button ID
 * @param {string} loadingText - Base text to display (e.g., "Uploading", "Downloading")
 */
export function showButtonLoading(button, loadingText = "Loading") {
    const btn = typeof button === 'string' ? document.getElementById(button) : button;
    if (!btn) return;

    // Store original content
    if (!btn.dataset.originalContent) {
        btn.dataset.originalContent = btn.innerHTML;
    }

    btn.disabled = true;
    
    let dots = 0;
    const intervalId = setInterval(() => {
        dots = (dots + 1) % 4;
        const dotText = '.'.repeat(dots);
        btn.innerText = `${loadingText}${dotText}`;
    }, 500);

    // Store interval ID
    buttonIntervals.set(btn, intervalId);
}

/**
 * Stop loading effect and restore button to original state
 * @param {HTMLElement|string} button - Button element or button ID
 */
export function hideButtonLoading(button) {
    const btn = typeof button === 'string' ? document.getElementById(button) : button;
    if (!btn) return;

    // Clear interval
    const intervalId = buttonIntervals.get(btn);
    if (intervalId) {
        clearInterval(intervalId);
        buttonIntervals.delete(btn);
    }

    // Restore original content
    if (btn.dataset.originalContent) {
        btn.innerHTML = btn.dataset.originalContent;
        delete btn.dataset.originalContent;
    }

    btn.disabled = false;
}
  