/** Joins class names. Same import path 21st.dev components expect, so more can be pasted in as they are. */
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Approximate letter widths in em for spacing words along the arc. */
export const em = (s: string) => [...s].reduce((n, c) => n + (/[ijl· ]/.test(c) ? 0.26 : /[frt]/.test(c) ? 0.38 : /[mwMW]/.test(c) ? 0.82 : /[A-Z]/.test(c) ? 0.64 : 0.57), 0)
