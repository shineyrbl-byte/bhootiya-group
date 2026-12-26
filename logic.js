// One member of the family group is not who they say they are. Find them before the battery is empty.
import { FAMILY, NIGHTS, FACTS, END } from './story.js';
export { FAMILY, NIGHTS, FACTS, END };
export const LIVES = 3, FULL = 100;
export const newGame = () => ({ n: 0, lives: LIVES, power: FULL, wrong: [], end: null, right: 0 });
export const night = (g) => NIGHTS[g.n];
// Removing the wrong person costs a life, and the battery always goes down.
export function remove(g, who) { if (g.end || g.wrong.includes(who) || !FAMILY[who]) return null; if (who === night(g).ghost) { g.right++; g.wrong = []; g.n++; if (g.n >= NIGHTS.length) g.end = 'won'; else g.power = Math.min(FULL, g.power + 6); return 'ghost'; } g.lives--; g.wrong.push(who); if (g.lives <= 0) g.end = 'lost'; return 'human'; }
export function drain(g, dt) { if (g.end) return; g.power = Math.max(0, g.power - dt * 0.38); if (!g.power) g.end = 'lost'; }
export const stars = (g) => (g.end !== 'won' ? 0 : g.lives === LIVES ? 3 : g.lives === 2 ? 2 : 1);
