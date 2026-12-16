/**
 * A/B test of the first screen.
 * Round 1 (25/11–16/12): A = welcome page with button, B = straight to quiz question 1. B won (more reach question 2 and checkout).
 * Round 2 (from 17/12): B = question 1 as it was; C = same position, short question with short answers.
 * A is retired but can still be forced with ?v=a. The variant sticks per browser, can be forced with ?v=a|b|c,
 * and is tagged in Clarity ("variante_inicio2") so the funnel can be compared by variant.
 */
import { clarityTag } from './clarity';

const STORAGE_KEY = 'pgb_ab_inicio2';
const FORCEABLE = ['a', 'b', 'c'];
const IN_TEST = ['b', 'c'];

let cached = null;

const pick = () => IN_TEST[Math.random() < 0.5 ? 0 : 1];

export const getWelcomeVariant = () => {
  if (cached) return cached;
  if (typeof window === 'undefined') return 'b';
  let variant = null;
  try {
    const forced = new URLSearchParams(window.location.search).get('v');
    if (FORCEABLE.includes(forced)) variant = forced;
  } catch {
    // Ignore malformed URLs
  }
  try {
    if (!variant) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (FORCEABLE.includes(saved)) variant = saved;
    }
    if (!variant) variant = pick();
    localStorage.setItem(STORAGE_KEY, variant);
  } catch {
    if (!variant) variant = pick();
  }
  clarityTag('variante_inicio2', variant);
  cached = variant;
  return variant;
};
