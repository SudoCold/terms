import { terms } from './data/terms.js';

const known = new Set(terms.map(term => term.id));
export function readIds(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? [...new Set(value.filter(id => known.has(id)))] : [];
  } catch { return []; }
}

export function writeIds(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { return false; }
}

export function readVisitedIds() {
  try {
    // Import known visits from v1 once; an explicit empty list means the user reset them.
    return localStorage.getItem('terms:visited') === null
      ? readIds('terms:recent')
      : readIds('terms:visited');
  } catch { return []; }
}
