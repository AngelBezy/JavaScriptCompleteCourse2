
const dateTime = []

function formatDateTime() {
const now = new Date();

// Custom date format: YYYY-MM-DD
const date = now.getFullYear() + '-' +
String(now.getMonth() + 1).padStart(2, '0') + '-' +
String(now.getDate()).padStart(2, '0');

// Custom time format: HH:MM:SS
const time = String(now.getHours()).padStart(2, '0') + ':' +
String(now.getMinutes()).padStart(2, '0') + ':' +
String(now.getSeconds()).padStart(2, '0');

document.querySelector(".js-time-display").innerHTML = `${date}  ${time}`;
// document.getElementById('date').textContent = date;
// document.getElementById('time').textContent = time;

}

formatDateTime();
setInterval(formatDateTime, 1000);
