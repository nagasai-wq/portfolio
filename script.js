// Target portfolio launch date: January 1, 2027 at 00:00:00 IST (+05:30).
// You can update this ISO timestamp anytime to change the countdown target.
const DEFAULT_LAUNCH_DATE = "2027-01-01T00:00:00+05:30";

/**
 * Resolves the target launch timestamp in milliseconds.
 * Allows an optional `?date=YYYY-MM-DDTHH:mm:ss+05:30` query parameter override for quick previews.
 */
function getTargetTimestamp() {
  const params = new URLSearchParams(window.location.search);
  const queryDate = params.get("date");

  if (queryDate) {
    const parsedQuery = Date.parse(queryDate);
    if (!Number.isNaN(parsedQuery)) {
      return parsedQuery;
    }
  }

  return Date.parse(DEFAULT_LAUNCH_DATE);
}

function padTwo(value) {
  return String(value).padStart(2, "0");
}

function initCountdown() {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  const statusEl = document.getElementById("launch-status");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) {
    return;
  }

  const targetTime = getTargetTimestamp();
  let timerId = null;

  function render() {
    const remainingMs = targetTime - Date.now();

    if (remainingMs <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";

      if (statusEl) {
        statusEl.hidden = false;
      }

      if (timerId !== null) {
        clearInterval(timerId);
        timerId = null;
      }
      return;
    }

    const totalSeconds = Math.floor(remainingMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = padTwo(days);
    hoursEl.textContent = padTwo(hours);
    minutesEl.textContent = padTwo(minutes);
    secondsEl.textContent = padTwo(seconds);
  }

  render();
  timerId = setInterval(render, 1000);
}

initCountdown();
