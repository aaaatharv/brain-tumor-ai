const KEY = "braintumorai_history";
const MAX = 20;

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function addHistory(fileName, result) {
  const entry = { id: Date.now(), fileName, date: new Date().toISOString(), result };
  const list = [entry, ...getHistory()].slice(0, MAX);
  // trim oldest entries if the browser quota is hit
  while (list.length) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
      break;
    } catch {
      list.pop();
    }
  }
  return entry;
}

export function clearHistory() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}
