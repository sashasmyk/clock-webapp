function updateClock() {
  const now = new Date();
  const utcHours = String(now.getUTCHours()).padStart(2, '0');
  const utcMinutes = String(now.getUTCMinutes()).padStart(2, '0');
  const utcSeconds = String(now.getUTCSeconds()).padStart(2, '0');

  const utcTime = `${utcHours}:${utcMinutes}:${utcSeconds}`;
  document.getElementById('clock').textContent = utcTime;
}

setInterval(updateClock, 1000);
updateClock(); // одразу показує поточний час UTC
