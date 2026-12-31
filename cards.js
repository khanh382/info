/* Vẽ mặt bài bằng SVG, hoa văn riêng cho từng dịch vụ */
const EMBLEM = {
  cuuho: `<path d="M-30-46c-20 0-16 16-16 27 0 12-6 19-15 19 9 0 15 7 15 19 0 11-4 27 16 27M30-46c20 0 16 16 16 27 0 12 6 19 15 19-9 0-15 7-15 19 0 11 4 27-16 27" fill="none" stroke="#FFF4D8" stroke-width="7" stroke-linecap="round"/><path d="M6-34-18 5H-3L-8 35 18-8H3Z" fill="#FFF4D8"/>`,
  baomat: `<path d="M0-56 46-38V-4C46 28 24 48 0 58-24 48-46 28-46-4V-38Z" fill="#FFF4D8"/><path d="M0-43 34-30V-4C34 20 18 36 0 44Z" fill="#000" opacity=".16"/><circle cy="-9" r="13" fill="var(--d)"/><path d="M-6-3H6L10 25H-10Z" fill="var(--d)"/>`,
  ai: `<path d="M-60 0Q0-52 60 0 0 52-60 0Z" fill="#FFF4D8"/><circle r="23" fill="var(--d)"/><circle r="11" fill="var(--c)"/><circle cx="-6" cy="-7" r="5" fill="#FFF4D8"/><g stroke="#FFF4D8" stroke-width="4" stroke-linecap="round"><path d="M0-42V-60M-28-36-38-52M28-36 38-52M0 42V60M-28 36-38 52M28 36 38 52"/></g><g fill="#FFF4D8"><circle cy="-62" r="5"/><circle cx="-40" cy="-55" r="5"/><circle cx="40" cy="-55" r="5"/><circle cy="62" r="5"/><circle cx="-40" cy="55" r="5"/><circle cx="40" cy="55" r="5"/></g>`,
  vps: `<g fill="#FFF4D8"><rect x="-44" y="-52" width="88" height="29" rx="6"/><rect x="-44" y="-15" width="88" height="29" rx="6"/><rect x="-44" y="22" width="88" height="29" rx="6"/></g><g fill="var(--d)"><circle cx="-29" cy="-37.500" r="5"/><circle cx="-29" cy="-.500" r="5"/><circle cx="-29" cy="36.500" r="5"/><path d="M-8-41H32v7H-8ZM-8-4H32v7H-8ZM-8 33H32v7H-8Z"/></g>`,
  thietke: `<path d="M0 60C-12 34-34 18-34-8L-17-52H17L34-8C34 18 12 34 0 60Z" fill="#FFF4D8"/><path d="M0 60C12 34 34 18 34-8L17-52H0Z" fill="#000" opacity=".14"/><path d="M0 54V4" stroke="var(--d)" stroke-width="4"/><circle cy="-4" r="9" fill="var(--d)"/><path d="M-58-40Q-30-66 0-60 30-66 58-40" fill="none" stroke="#FFF4D8" stroke-width="3"/><rect x="-64" y="-46" width="12" height="12" fill="#FFF4D8"/><rect x="52" y="-46" width="12" height="12" fill="#FFF4D8"/>`
};
const rays = Array.from({ length: 36 }, (_, i) => `<path d="M0 0 -6-190H6Z" transform="rotate(${i * 10})"/>`).join('');
const corner = '<path d="M20 62V34Q20 20 34 20H62M28 54Q30 30 54 28" fill="none" stroke="#F3D693" stroke-width="2"/><circle cx="31" cy="31" r="3" fill="#F3D693"/>';
const corners = corner + `<g transform="translate(240)scale(-1 1)">${corner}</g><g transform="translate(0 360)scale(1 -1)">${corner}</g><g transform="translate(240 360)scale(-1 -1)">${corner}</g>`;
let uid = 0;
function cardFace(s) {
  const k = 'c' + (++uid), words = s.name.split(' & ');
  const cap = words.length > 1 ? words : [s.name];
  const idx = `<text x="46" y="69" text-anchor="middle" font-size="33">${s.rank}</text>`;
  return `<svg viewBox="0 0 240 360" style="--c:${s.color};--d:${s.deep}" aria-hidden="true">
  <defs><linearGradient id="${k}g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#FBE6B0"/><stop offset=".45" stop-color="#B98532"/><stop offset="1" stop-color="#F0CE86"/></linearGradient>
  <radialGradient id="${k}r" cy=".45"><stop stop-color="${s.color}"/><stop offset="1" stop-color="${s.deep}"/></radialGradient><clipPath id="${k}p"><rect x="14" y="14" width="212" height="332" rx="9"/></clipPath></defs>
  <rect width="240" height="360" rx="16" fill="url(#${k}g)"/><rect x="7" y="7" width="226" height="346" rx="12" fill="#1C1508"/>
  <g clip-path="url(#${k}p)"><rect width="240" height="360" fill="url(#${k}r)"/><g transform="translate(120 160)" fill="#FFF4D8" opacity=".09">${rays}</g><path d="M0 268Q120 240 240 268V360H0Z" fill="#1C1508" opacity=".88"/><path d="M0 268Q120 240 240 268" fill="none" stroke="#F3D693" stroke-width="2"/></g>
  ${corners}<circle cx="120" cy="160" r="82" fill="${s.deep}" opacity=".55"/><circle cx="120" cy="160" r="82" fill="none" stroke="#F3D693" stroke-width="2.500"/><circle cx="120" cy="160" r="75" fill="none" stroke="#F3D693" stroke-dasharray="2 6"/>
  <g transform="translate(120 160)">${EMBLEM[s.id]}</g><g fill="#FFF4D8" font-family="'Cormorant Garamond',Georgia,serif" font-weight="700">${idx}<g transform="translate(240)"><text x="-46" y="69" text-anchor="middle" font-size="33">${s.rank}</text></g>
  ${cap.map((t, i) => `<text x="120" y="${cap.length > 1 ? 293 + i * 24 : 300}" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="600" letter-spacing="-.3" font-size="${cap.length > 1 ? 18 : 18.5}">${(i ? '& ' : '') + t}</text>`).join('')}</g></svg>`;
}
function cardBack() {
  const k = 'b' + (++uid);
  return `<svg viewBox="0 0 240 360" aria-hidden="true"><defs><pattern id="${k}" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H24V24" fill="none" stroke="#B98532" stroke-width="1.500"/><circle cx="12" cy="12" r="2.500" fill="#B98532"/></pattern></defs>
  <rect width="240" height="360" rx="16" fill="#E0B15A"/><rect x="7" y="7" width="226" height="346" rx="12" fill="#2A1F0B"/><rect x="16" y="16" width="208" height="328" rx="8" fill="url(#${k})" stroke="#E0B15A" stroke-width="2"/>
  <circle cx="120" cy="180" r="50" fill="#1C1508" stroke="#E0B15A" stroke-width="3"/><circle cx="120" cy="180" r="42" fill="none" stroke="#B98532"/><text x="120" y="195" text-anchor="middle" font-size="46" fill="#F3D693" font-weight="700" font-family="'Cormorant Garamond',Georgia,serif">PK</text></svg>`;
}
