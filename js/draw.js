// Original line drawings, made in code. Decorative ones are hidden from screen readers.

// The ramp is drawn at 1:12.8, so the picture follows our own advice.
export const heroDrawing = `<svg class="hero-art" viewBox="0 0 560 300" aria-hidden="true" focusable="false">
  <g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M8 262H552"/>
    <path d="M300 262V70H520V262"/><path d="M288 70H532L520 44H300Z"/>
    <path d="M288 70V92q12 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0 12.200 14 24.400 0V70"/>
    <path d="M322 244V122H396V244"/><path d="M384 182v10"/>
    <path d="M418 122H502V196H418Z"/><path d="M418 160H502M460 122V196" stroke-width="1.500"/>
    <path d="M300 244H520"/>
    <path class="fillable" d="M70 262L300 244V262Z"/>
    <path d="M92 224L300 208M92 224V260M196 216V252"/>
  </g>
  <g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="150" cy="159" r="11" fill="currentColor"/>
    <path d="M150 177L156 209H184L194 234"/><path d="M153 189L176 195"/>
    <circle cx="156" cy="230" r="25"/><circle cx="192" cy="244" r="8"/>
  </g>
  <g stroke="currentColor" stroke-width="1.500" fill="none">
    <path d="M70 280H300M70 274V286M300 274V286"/><path d="M322 108H396M322 102V114M396 102V114"/>
  </g>
</svg>`;

export const KIND_ICONS = {
  parking: '<path d="M9 20V5h5a4 4 0 0 1 0 8H9"/>',
  entrance: '<path d="M5 20V8l7-4 7 4v12M10 20v-7h4v7M3 20h18"/>',
  ramp: '<path d="M3 19L21 9v10ZM3 13l18-10"/>',
  door: '<path d="M6 20V4h12v16M4 20h16M15 12v1"/>',
  corridor: '<path d="M5 4v16M19 4v16M8 12h8M10 9l-3 3 3 3M14 9l3 3-3 3"/>',
  counter: '<path d="M3 9h18M5 9v10M19 9v10M5 14h14"/>',
  desk: '<path d="M3 10h18M5 10v9M19 10v9M9 10V5h6v5"/>',
  lift: '<path d="M5 4h14v16H5ZM12 4v16M8 11l1-2 1 2M14 11l1 2 1-2"/>',
  toilet: '<path d="M7 4h4v7H7ZM7 11h11a6 6 0 0 1-6 6H9v3h6"/>',
};
export const icon = (path) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${path}</svg>`;

// Two ramps on one scale, so "too short" can be seen. Lengths in mm along the surface.
export function rampDrawing({ rise, surface, needed, alt }) {
  const W = 600;
  const longest = Math.max(surface || 0, needed);
  const k = (W - 20) / longest;
  const h = Math.max(rise * k, 6);
  const wedge = (length, y, cls) => {
    const run = Math.sqrt(Math.max(length ** 2 - rise ** 2, 0)) * k;
    return `<path class="${cls}" d="M10 ${y}H${(10 + run).toFixed(1)}V${(y - h).toFixed(1)}Z"/>`;
  };
  const y1 = h + 8;
  const y2 = surface ? y1 + h + 28 : y1;
  return `<svg class="ramp-art" viewBox="0 0 ${W} ${Math.ceil(y2 + 12)}" role="img" aria-label="${alt}">
    ${surface ? wedge(surface, y1, 'now') : ''}${wedge(needed, y2, 'needed')}
  </svg>`;
}
