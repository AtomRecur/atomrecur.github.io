/**
 * Resolves once the hero's first real view is on screen (or could not be loaded).
 * Anything below the fold waits for it, so it never competes with the hero for bandwidth.
 */
let settle: () => void;
export const heroSettled = new Promise<void>(resolve => { settle = resolve; });
export const markHeroSettled = () => settle();
