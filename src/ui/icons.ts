import type { MarkerColor } from '../art/types';

export const ICONS = {
  sunBrand: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="18" fill="#FFD426" stroke="#3B2416" stroke-width="4"/><g stroke="#FF921A" stroke-width="4.5" stroke-linecap="round"><line x1="32" y1="4" x2="32" y2="10"/><line x1="32" y1="54" x2="32" y2="60"/><line x1="4" y1="32" x2="10" y2="32"/><line x1="54" y1="32" x2="60" y2="32"/><line x1="12" y1="12" x2="16" y2="16"/><line x1="48" y1="48" x2="52" y2="52"/><line x1="52" y1="12" x2="48" y2="16"/><line x1="16" y1="48" x2="12" y2="52"/></g><circle cx="26" cy="29" r="2.6" fill="#3B2416"/><circle cx="38" cy="29" r="2.6" fill="#3B2416"/><path d="M25 36 Q32 42 39 36" fill="none" stroke="#3B2416" stroke-width="3.5" stroke-linecap="round"/></svg>`,

  myArtFrame: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="6" y="10" width="52" height="44" rx="8" fill="#FFFDF8" stroke="#3B2416" stroke-width="4"/><rect x="12" y="16" width="40" height="32" rx="4" fill="#8CD8FF"/><circle cx="23" cy="25" r="5" fill="#FFD426"/><path d="M12 46 L26 31 L37 42 L44 35 L52 46 Z" fill="#3CD15C"/></svg>`,

  soundOn: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 24 H24 L38 12 V52 L24 40 H12 Z" fill="currentColor" stroke="#2B2330" stroke-width="3.5" stroke-linejoin="round"/><path d="M45 22 Q53 32 45 42" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><path d="M51 15 Q62 32 51 49" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/></svg>`,

  soundOff: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 24 H24 L38 12 V52 L24 40 H12 Z" fill="currentColor" stroke="#2B2330" stroke-width="3.5" stroke-linejoin="round"/><line x1="44" y1="22" x2="58" y2="42" stroke="#EF3E4A" stroke-width="6" stroke-linecap="round"/><line x1="58" y1="22" x2="44" y2="42" stroke="#EF3E4A" stroke-width="6" stroke-linecap="round"/></svg>`,

  cartoonSun: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="18" fill="#FFD426" stroke="#6E4200" stroke-width="4"/><g stroke="#FF921A" stroke-width="4.5" stroke-linecap="round"><line x1="32" y1="5" x2="32" y2="11"/><line x1="32" y1="53" x2="32" y2="59"/><line x1="5" y1="32" x2="11" y2="32"/><line x1="53" y1="32" x2="59" y2="32"/><line x1="13" y1="13" x2="17" y2="17"/><line x1="47" y1="47" x2="51" y2="51"/><line x1="51" y1="13" x2="47" y2="17"/><line x1="17" y1="47" x2="13" y2="51"/></g></svg>`,

  nightmareFace: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 28 L10 10 L26 20 Q32 18 38 20 L54 10 L50 28 C54 44 45 55 32 55 C19 55 10 44 14 28 Z" fill="#944BF0" stroke="#231B26" stroke-width="4" stroke-linejoin="round"/><circle cx="24" cy="31" r="5" fill="#1A1220"/><circle cx="40" cy="31" r="5" fill="#1A1220"/><circle cx="24" cy="31" r="2.2" fill="#FF79F2"/><circle cx="40" cy="31" r="2.2" fill="#FF79F2"/><path d="M19 41 Q32 51 45 41 L40 46 L35 42 L32 47 L29 42 L24 46 Z" fill="#1A1220" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/></svg>`,

  tabSmiling: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FFD426" stroke="#3B2416" stroke-width="4"/><circle cx="23" cy="26" r="4" fill="#231B26"/><circle cx="41" cy="26" r="4" fill="#231B26"/><path d="M18 34 Q32 50 46 34 Q32 40 18 34 Z" fill="#231B26"/><path d="M25 42 Q32 46 39 42" fill="none" stroke="#FF6B9C" stroke-width="4" stroke-linecap="round"/></svg>`,

  tabPrototype: `<svg viewBox="0 0 64 64" aria-hidden="true"><line x1="32" y1="7" x2="32" y2="17" stroke="#231B26" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="7" r="4.5" fill="#FFD426" stroke="#231B26" stroke-width="3"/><rect x="12" y="18" width="40" height="34" rx="11" fill="#A8F0F8" stroke="#231B26" stroke-width="4"/><circle cx="24" cy="32" r="5" fill="#231B26"/><circle cx="40" cy="32" r="5" fill="#231B26"/><circle cx="24" cy="32" r="2" fill="#FF5EB2"/><circle cx="40" cy="32" r="2" fill="#FF5EB2"/><rect x="22" y="41" width="20" height="5" rx="2.5" fill="#231B26"/></svg>`,

  tabScenes: `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="18" width="34" height="28" rx="6" fill="#FFE8A3" stroke="#231B26" stroke-width="3.5" transform="rotate(-8 27 32)"/><rect x="20" y="16" width="36" height="30" rx="6" fill="#FFFFFF" stroke="#231B26" stroke-width="3.5" transform="rotate(6 38 31)"/><path d="M24 38 Q36 22 50 38" fill="none" stroke="#FF5EB2" stroke-width="4.5" stroke-linecap="round"/><path d="M28 39 Q36 28 46 39" fill="none" stroke="#FFD426" stroke-width="4" stroke-linecap="round"/><path d="M12 14 L15 10 L18 14 L15 18 Z" fill="#FFD426"/></svg>`,

  tabFreeDraw: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 46 A24 24 0 0 1 56 46" fill="none" stroke="#EF3E4A" stroke-width="7" stroke-linecap="round"/><path d="M14 46 A18 18 0 0 1 50 46" fill="none" stroke="#FFD426" stroke-width="6.5" stroke-linecap="round"/><path d="M20 46 A12 12 0 0 1 44 46" fill="none" stroke="#2B7FFF" stroke-width="6" stroke-linecap="round"/><path d="M40 44 L54 16 L60 20 L46 48 Z" fill="#FF7A1A" stroke="#231B26" stroke-width="3" stroke-linejoin="round"/></svg>`,

  home: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 30 L32 10 L54 30 V54 H10 Z" fill="#FFFDF8" stroke="#3B2416" stroke-width="4.5" stroke-linejoin="round"/><path d="M6 31 L32 8 L58 31" fill="none" stroke="#C43026" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="25" y="36" width="14" height="18" rx="4" fill="#FF8C24" stroke="#3B2416" stroke-width="3.5"/></svg>`,

  undo: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 16 L10 30 L26 44 V35 C39 35 48 40 52 50 C52 33 42 23 26 23 Z" fill="#FFFFFF" stroke="#184E94" stroke-width="4" stroke-linejoin="round"/></svg>`,

  redo: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M38 16 L54 30 L38 44 V35 C25 35 16 40 12 50 C12 33 22 23 38 23 Z" fill="#FFFFFF" stroke="#184E94" stroke-width="4" stroke-linejoin="round"/></svg>`,

  colorWheel: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FFFFFF" stroke="#231B26" stroke-width="4"/><path d="M32 32 L32 10 A22 22 0 0 1 51 21 Z" fill="#EF3E4A"/><path d="M32 32 L51 21 A22 22 0 0 1 51 43 Z" fill="#FFD426"/><path d="M32 32 L51 43 A22 22 0 0 1 32 54 Z" fill="#2CC352"/><path d="M32 32 L32 54 A22 22 0 0 1 13 43 Z" fill="#2B7FFF"/><path d="M32 32 L13 43 A22 22 0 0 1 13 21 Z" fill="#944BF0"/><path d="M32 32 L13 21 A22 22 0 0 1 32 10 Z" fill="#FF7A1A"/><circle cx="32" cy="32" r="8" fill="#FFFFFF" stroke="#231B26" stroke-width="3"/></svg>`,

  clearBroom: `<svg viewBox="0 0 64 64" aria-hidden="true"><line x1="48" y1="10" x2="28" y2="34" stroke="#8C5638" stroke-width="7" stroke-linecap="round"/><path d="M22 30 L36 42 L22 56 L8 44 Z" fill="#FFD426" stroke="#3B2416" stroke-width="3.5" stroke-linejoin="round"/><line x1="16" y1="42" x2="12" y2="48" stroke="#3B2416" stroke-width="3" stroke-linecap="round"/><line x1="23" y1="47" x2="19" y2="53" stroke="#3B2416" stroke-width="3" stroke-linecap="round"/></svg>`,

  starDone: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6 L40 22 L58 25 L44 37 L48 56 L32 47 L16 56 L20 37 L6 25 L24 22 Z" fill="#FFF3A3" stroke="#7A4900" stroke-width="4" stroke-linejoin="round"/></svg>`,

  starGold: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5 L40 22 L59 24 L45 37 L49 56 L32 47 L15 56 L19 37 L5 24 L24 22 Z" fill="#FFD426" stroke="#8F5900" stroke-width="4" stroke-linejoin="round"/></svg>`,

  toolMarker: `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(-38 32 32)"><rect x="18" y="14" width="28" height="36" rx="8" fill="#944BF0" stroke="#231B26" stroke-width="3.5"/><rect x="22" y="18" width="6" height="28" rx="3" fill="rgba(255,255,255,0.45)"/><path d="M22 50 H42 L38 58 H26 Z" fill="#FF7A1A" stroke="#231B26" stroke-width="3" stroke-linejoin="round"/></g><path d="M48 12 L50 18 L56 20 L50 22 L48 28 L46 22 L40 20 L46 18 Z" fill="#FFE64D"/><path d="M14 44 L15.5 48 L19.5 49.5 L15.5 51 L14 55 L12.5 51 L8.5 49.5 L12.5 48 Z" fill="#FFFFFF"/></svg>`,

  toolGlitter: `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF5EB2"/><stop offset="35%" stop-color="#FFD426"/><stop offset="68%" stop-color="#2CC352"/><stop offset="100%" stop-color="#2B7FFF"/></linearGradient></defs><path d="M46 10 L54 18 L30 42 L22 34 Z" fill="url(#rb)" stroke="#231B26" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 34 C14 38 10 46 12 52 C18 54 26 50 30 42 Z" fill="#FF79C6" stroke="#231B26" stroke-width="3.5" stroke-linejoin="round"/><circle cx="16" cy="18" r="3" fill="#FFF3A3"/><circle cx="50" cy="40" r="3.5" fill="#FFFFFF"/></svg>`,

  toolStickers: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FF8AC9" stroke="#231B26" stroke-width="4"/><circle cx="24" cy="27" r="3.8" fill="#231B26"/><circle cx="40" cy="27" r="3.8" fill="#231B26"/><path d="M22 37 Q32 45 42 37" fill="none" stroke="#231B26" stroke-width="4" stroke-linecap="round"/><path d="M40 52 C44 44 50 40 54 38 C52 46 47 51 40 52 Z" fill="#FFFDF8" stroke="#231B26" stroke-width="3"/></svg>`,

  toolEraser: `<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="rotate(-32 32 32)"><rect x="14" y="20" width="36" height="24" rx="7" fill="#FF9BC4" stroke="#231B26" stroke-width="3.8"/><rect x="36" y="20" width="14" height="24" rx="5" fill="#FFFDF8" stroke="#231B26" stroke-width="3.8"/></g></svg>`,

  backArrow: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M36 14 L16 32 L36 50 M18 32 H50" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  download: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 10 V40 M18 28 L32 42 L46 28 M12 52 H52" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  eye: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 32 C14 16 50 16 58 32 C50 48 14 48 6 32 Z" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linejoin="round"/><circle cx="32" cy="32" r="9" fill="currentColor"/></svg>`,

  trash: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 20 H50 M22 20 V12 H42 V20 M18 20 L21 54 H43 L46 20" fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  brush: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M46 10 L54 18 L28 44 L20 36 Z" fill="#FFFFFF" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M20 36 C12 40 10 48 12 54 C19 54 26 50 28 44 Z" fill="#FFD426" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>`,

  check: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 34 L26 46 L50 18" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  cross: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 16 L48 48 M48 16 L16 48" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/></svg>`,

  palette: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 8 C17 8 8 19 8 33 C8 47 19 56 32 56 C38 56 42 52 40 47 C38 43 41 39 46 39 H50 C54 39 56 35 56 30 C56 17 45 8 32 8 Z" fill="#F2C894" stroke="#3B2416" stroke-width="4"/><circle cx="22" cy="24" r="4.5" fill="#EF3E4A"/><circle cx="34" cy="19" r="4.5" fill="#FFD426"/><circle cx="44" cy="26" r="4.5" fill="#2B7FFF"/><circle cx="20" cy="37" r="4.5" fill="#2CC352"/></svg>`,
};

/** Realistic standing glossy art marker matching our approved studio mocks! */
export function renderStandingMarkerSvg(marker: MarkerColor): string {
  const strokeCol = marker.hex === '#2B2330' ? '#110D14' : '#231B26';
  return `<svg viewBox="0 0 56 96" aria-hidden="true">
    <!-- Felt Marker Tip -->
    <path d="M22 18 L24 6 Q28 2 32 6 L34 18 Z" fill="${marker.hex}" stroke="${strokeCol}" stroke-width="3" stroke-linejoin="round"/>
    <!-- Tapered Charcoal Collar -->
    <path d="M14 34 L20 18 H36 L42 34 Z" fill="#3B3442" stroke="#1E1824" stroke-width="3" stroke-linejoin="round"/>
    <path d="M21 21 L18 32" stroke="rgba(255,255,255,0.35)" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Glossy Colored Marker Barrel -->
    <rect x="9" y="34" width="38" height="62" rx="7" fill="${marker.hex}" stroke="${strokeCol}" stroke-width="3.2"/>
    <rect x="14" y="40" width="7" height="50" rx="3.5" fill="rgba(255,255,255,0.42)"/>
    <rect x="37" y="40" width="5" height="50" rx="2.5" fill="${marker.capHex}" opacity="0.5"/>
  </svg>`;
}
