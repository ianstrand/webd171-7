// The YouTube search API returns titles with HTML entities (e.g. "Don&#39;t").
// React escapes text itself, so decode them back to plain characters.
const NAMED = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"};

export function decodeEntities(text) {
  if (!text) {
    return text;
  }
  return text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, entity) => {
    const name = entity.toLowerCase();
    if (name.startsWith('#x')) {
      return String.fromCodePoint(parseInt(name.slice(2), 16));
    }
    if (name.startsWith('#')) {
      return String.fromCodePoint(parseInt(name.slice(1), 10));
    }
    return NAMED[name];
  });
}
