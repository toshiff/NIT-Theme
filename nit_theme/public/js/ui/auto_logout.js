// Function to logout
function init_logout() {
    frappe.app.logout(); // Logout from Frappe
}

// Inactivity timeout (in milliseconds) - e.g., 30 minutes
const inactivityTimeout = 30 * 60 * 1000;

let inactivityTimer;

// Broadcast user activity to other tabs
function broadcastActivity() {
    localStorage.setItem("userActivity", Date.now());
}

// Reset inactivity timer
function resetInactivityTimer() {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(init_logout, inactivityTimeout);
}

// Debounce function to limit rapid event calls (useful for mousemove)
function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

// Event listeners to detect user activity
const debouncedReset = debounce(() => {
    resetInactivityTimer();
    broadcastActivity(); // Notify other tabs
}, 200);

["mousemove", "keypress", "click", "scroll", "touchstart"].forEach(event => {
    document.addEventListener(event, debouncedReset);
});

// Initialize the timer
resetInactivityTimer();

// Synchronize between tabs
window.addEventListener("storage", (event) => {
    if (event.key === "userActivity") {
        resetInactivityTimer(); // Reset timer if activity detected in another tab
    }
});