const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const gridCells = Array.from(document.querySelectorAll('.grid-cell'));
const usernameTarget = document.getElementById('telegram-user');
const statusTarget = document.getElementById('sheet-status');
const form = document.getElementById('sheet-form');
const completeNextBtn = document.getElementById('complete-next');

const uiState = {
  completions: dayOrder.reduce((acc, day) => ({ ...acc, [day]: false }), {})
};

function updateTelegramUser() {
  const webApp = window.Telegram?.WebApp;
  if (!webApp) {
    usernameTarget.textContent = 'Guest (web preview)';
    return;
  }

  webApp.ready();
  webApp.expand();
  const user = webApp.initDataUnsafe?.user;
  if (user) {
    const fullName = [user.first_name, user.last_name].filter(Boolean).join(' ').trim();
    usernameTarget.textContent = user.username ? `@${user.username}` : fullName || 'Telegram user';
  } else {
    usernameTarget.textContent = 'Telegram user';
  }
}

function renderGrid() {
  gridCells.forEach((cell) => {
    const day = cell.dataset.day;
    const isDone = uiState.completions[day];
    cell.dataset.status = isDone ? 'done' : '';
  });
}

function toggleDay(day) {
  uiState.completions[day] = !uiState.completions[day];
  renderGrid();
}

function completeNextDay() {
  const next = dayOrder.find((day) => !uiState.completions[day]);
  if (!next) {
    setStatus('All days are already marked. Reset from the sheet to start again.', 'success');
    return;
  }
  uiState.completions[next] = true;
  renderGrid();
}

function setStatus(message, variant = '') {
  statusTarget.textContent = message;
  statusTarget.className = `status ${variant}`.trim();
}

async function connectSheet(event) {
  event.preventDefault();
  const formData = new FormData(form);
  const sheetId = formData.get('sheetId').trim();
  const range = formData.get('range').trim();
  const apiKey = formData.get('apiKey').trim();

  if (!sheetId || !range || !apiKey) {
    setStatus('Fill Sheet ID, range, and API key.', 'error');
    return;
  }

  try {
    setStatus('Connecting…');
    const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${encodeURIComponent(range)}`);
    url.searchParams.set('key', apiKey);

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Google Sheets returned ${response.status}`);
    }
    const result = await response.json();
    const row = result.values?.[0];
    if (!row) {
      throw new Error('No data found in that range.');
    }

    dayOrder.forEach((day, index) => {
      const value = row[index];
      uiState.completions[day] = Boolean(value && value.trim());
    });

    renderGrid();
    setStatus('Loaded from Google Sheet. Update the Sheet to reflect new values.', 'success');
  } catch (error) {
    console.error(error);
    setStatus(error.message || 'Failed to read the Google Sheet.', 'error');
  }
}

function attachEventListeners() {
  gridCells.forEach((cell) => {
    cell.addEventListener('click', () => {
      toggleDay(cell.dataset.day);
    });
  });

  completeNextBtn.addEventListener('click', completeNextDay);
  form.addEventListener('submit', connectSheet);
}

updateTelegramUser();
renderGrid();
attachEventListeners();
