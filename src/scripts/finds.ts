const storageKey = 'patina:saved-pieces';
const changeEvent = 'patina:finds-change';
let saved = new Set<string>();
let storageAvailable = true;

function readFinds(): Set<string> {
  if (!storageAvailable) return saved;

  try {
    const raw = localStorage.getItem(storageKey);
    const ids: unknown = raw ? JSON.parse(raw) : [];
    saved = new Set(Array.isArray(ids) ? ids.filter((id): id is string => typeof id === 'string') : []);
  } catch {
    // Keep the current selection if storage cannot be read.
  }
  return saved;
}

export function watchFinds(render: (ids: ReadonlySet<string>) => void): void {
  const refresh = () => render(readFinds());
  refresh();
  window.addEventListener(changeEvent, refresh);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', (event) => {
    if (event.key === storageKey || event.key === null) refresh();
  });
}

export function toggleFind(id: string): boolean {
  readFinds();
  const removed = saved.delete(id);
  if (!removed) saved.add(id);

  if (storageAvailable) {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      storageAvailable = false;
    }
  }
  window.dispatchEvent(new Event(changeEvent));
  if (!removed) window.dispatchEvent(new Event('patina:find-added'));
  return storageAvailable;
}
