function updateClock() {
  const now = new Date();

  // UTC Time
  const utcHours = String(now.getUTCHours()).padStart(2, '0');
  const utcMinutes = String(now.getUTCMinutes()).padStart(2, '0');
  const utcSeconds = String(now.getUTCSeconds()).padStart(2, '0');
  document.getElementById('clock').textContent = `${utcHours}:${utcMinutes}:${utcSeconds}`;

  // UTC Date
  const day = String(now.getUTCDate()).padStart(2, '0');
  const month = now.toLocaleString('en-GB', { month: 'long', timeZone: 'UTC' });
  const year = now.getUTCFullYear();
  document.getElementById('date').textContent = `${day} ${month} ${year}`;
}

setInterval(updateClock, 1000);
updateClock();
