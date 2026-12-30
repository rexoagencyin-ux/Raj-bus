// Optional scenery-only profile for powerful phones. Retain the shipped
// phone controls, viewport and gear defaults. phone28 stays true, so from
// Web 37 the phone frame limit and adaptive resolution also stay on. Web 36
// tied both to compact28 and ran this profile without a frame limit.
// tools/web.py fills in the chunk name at build time. The query separates
// the original module from its import-map alias.
export * from '/game/part-YIOT3BGQ.js?base=42&v=44'
export const compact28 = false
export const far28 = 1200
export function detailedDriver31() { return true }
document.documentElement.classList.add('androidDetailed')
