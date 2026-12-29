// Links the user saved from this browser, kept in localStorage.
// `token` is the secret edit token the backend returns when a link is
// created. Only the creator has it, so only the creator can update or
// delete the drawing. Links saved before edit tokens existed have none.
export type SavedLink = { id: string; label: string; token?: string };

const KEY = 'links';

export function readSavedLinks(): SavedLink[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeSavedLinks(links: SavedLink[]) {
  localStorage.setItem(KEY, JSON.stringify(links));
}

export function addSavedLink(link: SavedLink) {
  writeSavedLinks([...readSavedLinks(), link]);
}

export function removeSavedLink(id: string) {
  writeSavedLinks(readSavedLinks().filter((l) => String(l.id) !== id));
}

export function editHeaders(id: string): Record<string, string> {
  const token = readSavedLinks().find((l) => String(l.id) === id)?.token;
  return token ? { 'X-Edit-Token': token } : {};
}
