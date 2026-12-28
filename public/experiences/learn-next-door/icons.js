/* Class icons in the brand colours. Each one is drawn on a 64 by 64 grid. */
const CLASS_ICONS = (() => {
  const P = "#3f3590", V = "#7778f6", O = "#f0954a", S = "#ffc067", L = "#cdc8ff", W = "#fff", K = "#e39a63";
  const line = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const fill = (d, c) => `<path d="${d}" fill="${c}"/>`;
  return {
    // Bharatanatyam: bent knees, pleated fan, flowers in the bun
    dance: line("M28 23 17 21 20 8", K, 3.6) + line("M36 23 47 27 57 20", K, 3.6) + dot(20, 8, 2.4, K) + dot(57, 20, 2.4, K)
      + fill("M27 36h10l12 8-5 12q-12 5-24 0l-5-12z", O) + line("M24 45 26 57M32 40V59M40 45 38 57", S, 2) + line("M18 47q14 7 28 0", S, 2.4)
      + line("M20 55 12 58M44 55l8 3", K, 3.6) + line("M19.500 52.500l1.500 3.500M44.500 52.500l-1.500 3.500", S, 3)
      + fill("M26 21q6 3 12 0l-1.500 9 1.500 7H26l1.500-7z", P) + line("M27 34h10", S, 2.6) + fill("M30 15h4v7h-4z", K)
      + dot(32, 7.500, 4.600, P) + dot(32, 12, 5.800, K) + fill("M26 12a6 6 0 0 1 12 0q-3-4-6-4t-6 4z", P) + line("M27.500 6.500q4.500-5 9 0", W, 2.200) + line("M27.500 6.500q4.500-5 9 0", S, 1.200) + dot(32, 11.300, .9, "#c81e1e"),
    tabla: fill("M7 26l3 21q9 8 18 0l3-21z", O) + line("M11 29l4 20M19 31v21M27 29l-4 20", S, 2) + `<ellipse cx="19" cy="25" rx="12" ry="5.500" fill="${W}" stroke="${P}" stroke-width="2"/><ellipse cx="19" cy="25" rx="4.500" ry="2" fill="${P}"/>`
      + fill("M30 31q0 24 14 24t14-24z", P) + line("M34 37l5 15M44 39v14M54 37l-5 15", V, 2) + `<ellipse cx="44" cy="30" rx="14" ry="6.500" fill="${W}" stroke="${O}" stroke-width="2.400"/><ellipse cx="41" cy="30" rx="5" ry="2.300" fill="${P}"/>`,
    mic: `<g transform="rotate(38 32 32)">` + fill("M26 29h12l-2.500 25q-3.500 3-7 0z", P) + line("M32 38v4", S, 3) + dot(32, 19, 12, O) + line("M22 14q10 6 20 0M20.500 21q11.500 6 23 0M28 8q-3 11 0 22M36 8q3 11 0 22", S, 1.500) + `<rect x="22" y="27" width="20" height="6" rx="3" fill="${V}"/></g>` + line("M14 21V9l9-2v11", V, 2.800) + dot(11.500, 21, 3, V) + dot(20.500, 18, 3, V),
    abacus: `<rect x="9" y="9" width="46" height="46" rx="8" fill="${W}" stroke="${P}" stroke-width="5"/>` + line("M12 21h40M12 32h40M12 43h40", L, 2.500)
      + [[17, 21, O], [25, 21, O], [46, 21, O], [18, 32, V], [38, 32, V], [46, 32, V], [17, 43, S], [25, 43, S], [33, 43, S]].map(([x, y, c]) => `<rect x="${x - 3.500}" y="${y - 5}" width="7" height="10" rx="3.500" fill="${c}"/>`).join(""),
    racket: `<g transform="rotate(-38 28 30)"><ellipse cx="28" cy="20" rx="13" ry="16" fill="${W}"/>` + line("M22 7v26M28 5v30M34 7v26M16 14h24M15 21h26M17 28h22", L, 1.500) + `<ellipse cx="28" cy="20" rx="13" ry="16" fill="none" stroke="${P}" stroke-width="4"/>` + line("M28 37v9", V, 3.400) + line("M28 47v11", O, 6) + `</g>`
      + `<g transform="rotate(28 49 18)">` + fill("M42 8h14l-4 13h-6z", V) + line("M46.500 9l1 11M51.500 9l-1 11M43.500 14h11", W, 1.300) + fill("M45 21h8v2a4 4 0 0 1-8 0z", O) + `</g>`,
    palette: fill("M31 11C17 11 7 21 7 33s10 21 22 21c5 0 6-3 5-6-2-5 1-8 6-8h7c5 0 8-3 8-8 0-12-10-21-24-21z", P) + dot(18, 33, 4, S) + dot(22, 22, 4, O) + dot(33, 18.500, 4, W) + dot(43, 24, 4, V)
      + line("M58 9 42 43", O, 4) + line("M42 43 40 47", L, 5) + fill("M42.500 46.500q-1 8-9 9.500 3-3 3.500-7 .5-4 5.500-2.500z", S),
    chess: fill("M22 45q0-10 7-16 2-2 2-5-5 4-12 5l-4-6 9-13q2-3 6-3l2-5 5 6c11 3 14 17 9 37z", P) + line("M41 15q5 10 2 24", V, 3) + dot(28, 16.500, 1.900, S) + `<rect x="17" y="44" width="34" height="6" rx="3" fill="${O}"/><rect x="13" y="50" width="42" height="7" rx="3.500" fill="${P}"/>`,
    guitar: `<g transform="rotate(42 32 32)"><rect x="29.500" y="-1" width="5" height="33" rx="1.500" fill="${P}"/><rect x="27" y="-6" width="10" height="10" rx="3" fill="${V}"/>` + fill("M32 25c7 0 11 4 10 9-1 4 5 7 5 14 0 9-6 14-15 14s-15-5-15-14c0-7 6-10 5-14-1-5 3-9 10-9z", O) + dot(32, 42, 5.500, P) + `<rect x="25" y="52" width="14" height="3.600" rx="1.800" fill="${P}"/>` + line("M30.800 2v50M33.200 2v50", W, .9) + `</g>`,
    pot: fill("M23 12h18q2 0 2 2t-2 3l-2 4q12 6 12 17 0 9-9 14H22q-9-5-9-14 0-11 12-17l-2-4q-2-1-2-3t2-2z", O) + line("M15.500 32q16.500 6 33 0", S, 3) + line("M14.500 40l4.500 4 4.300-4 4.300 4 4.400-4 4.400 4 4.300-4 4.300 4 4.500-4", W, 2.200) + `<rect x="10" y="52" width="44" height="6" rx="3" fill="${P}"/>`,
    yoga: dot(32, 13, 6.500, K) + fill("M25.500 12a6.500 6.500 0 0 1 13 0q-6.500-3.500-13 0z", P) + dot(32, 5.500, 3, P) + line("M26 26 14 42M38 26l12 16", K, 4.200) + fill("M25 23q7-3 14 0l-1.500 20h-11z", V) + line("M32 47 15 53q-5 0-3-4 2-3 8-4l12-2 12 2q6 1 8 4 2 4-3 4z", P, 5) + fill("M20 45h24l-4 7H24z", P) + line("M10 59.500h44", S, 3.400)
  };
})();
