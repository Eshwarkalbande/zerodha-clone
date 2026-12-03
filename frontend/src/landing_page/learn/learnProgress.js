/**
 * Per-user Learn completion progress persisted in localStorage.
 */

export function getLearnProgressKey(user) {
  const userId = user?.id || user?.email || "guest";
  return `zerodha_learn_progress_${String(userId).toLowerCase()}`;
}

export function readCompletedSlugs(user) {
  try {
    const raw = window.localStorage.getItem(getLearnProgressKey(user));
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.filter((slug) => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

export function saveCompletedSlugs(user, slugs) {
  const unique = Array.from(new Set(slugs));
  try {
    window.localStorage.setItem(getLearnProgressKey(user), JSON.stringify(unique));
  } catch {
    // Ignore storage quota errors in restricted environments.
  }
  return unique;
}

export function toggleSlugCompleted(user, slug) {
  const current = readCompletedSlugs(user);
  const exists = current.includes(slug);
  const next = exists ? current.filter((item) => item !== slug) : [...current, slug];
  return saveCompletedSlugs(user, next);
}
