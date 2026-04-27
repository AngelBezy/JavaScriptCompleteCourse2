

// Get the current date and time
const now = new Date();

// Format and display it
document.getElementById('datetime').textContent = now.toLocaleString();

// Method 2: Auto-update every second

function updateDateTime() {
const now = new Date();
document.getElementById('dateTimeDiv').textContent = now.toLocaleString();
}

// Update immediately
updateDateTime();

// Update every second
setInterval(updateDateTime, 1000);
