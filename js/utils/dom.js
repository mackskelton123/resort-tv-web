/**
 * Null-safe DOM helpers (prevents any startup or render crash)
 */
export const getEl = (id) => document.getElementById(id);

export const setText = (id, text) => {
  const el = getEl(id);
  if (el) el.textContent = text;
};

export const escapeHtml = (str) =>
  String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
