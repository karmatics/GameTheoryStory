/*
 * StoryArt — Editorial vector artwork, expressive avatars, stage props,
 * and visual-explainer SVG diagrams for "The Dollar in the Bucket".
 */
class StoryArt {
  static CHARACTERS = [
    { name: 'Ana',  skin: '#f2c6a0', cheek: '#e8958a', hair: '#3b2417', style: 'bob',     shirt: '#3b82f6', collar: '#dbeafe', glasses: false },
    { name: 'Ben',  skin: '#d99b66', cheek: '#c97a63', hair: '#1e1b18', style: 'spiky',   shirt: '#e11d48', collar: '#ffe4e6', glasses: false },
    { name: 'Cora', skin: '#8d5524', cheek: '#783f25', hair: '#1a1412', style: 'bun',     shirt: '#10b981', collar: '#d1fae5', glasses: false },
    { name: 'Dev',  skin: '#c68642', cheek: '#b56e52', hair: '#1c1917', style: 'side',    shirt: '#8b5cf6', collar: '#ede9fe', glasses: true  },
    { name: 'Eli',  skin: '#f6d2b4', cheek: '#eaa096', hair: '#b45309', style: 'curls',   shirt: '#f59e0b', collar: '#fef3c7', glasses: false },
    { name: 'Fay',  skin: '#a1665e', cheek: '#8c4c47', hair: '#271713', style: 'waves',   shirt: '#06b6d4', collar: '#cffafe', glasses: false },
    { name: 'Gus',  skin: '#e8ba93', cheek: '#d88c7f', hair: '#52525b', style: 'buzz',    shirt: '#64748b', collar: '#f1f5f9', glasses: false },
    { name: 'Hana', skin: '#f5cfa8', cheek: '#e99b91', hair: '#18181b', style: 'pigtail', shirt: '#ec4899', collar: '#fce7f3', glasses: true  },
    { name: 'Ivo',  skin: '#d2996c', cheek: '#be7a5f', hair: '#451a03', style: 'part',    shirt: '#65a30d', collar: '#ecfccb', glasses: false },
    { name: 'Jo',   skin: '#9d6237', cheek: '#84482a', hair: '#231712', style: 'afro',    shirt: '#ea580c', collar: '#ffedd5', glasses: false }
  ];

  /* ------------------------------------------------ Portraits (72×72 viewBox) */
  static PORTRAITS = {
    narrator: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sa-p-nar" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/>
        </radialGradient>
        <linearGradient id="sa-mic-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f8fafc"/><stop offset="55%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/>
        </linearGradient>
      </defs>
      <rect width="80" height="80" fill="url(#sa-p-nar)"/>
      <circle cx="40" cy="36" r="28" fill="#38bdf8" opacity="0.09"/>
      <path d="M16 32 Q12 37 16 42 M64 32 Q68 37 64 42" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      <path d="M11 27 Q5 37 11 47 M69 27 Q75 37 69 47" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-linecap="round" opacity="0.28"/>
      <rect x="30" y="14" width="20" height="32" rx="10" fill="url(#sa-mic-body)" stroke="#475569" stroke-width="1.2"/>
      <g stroke="#64748b" stroke-width="1.4" stroke-linecap="round" opacity="0.7">
        <line x1="33" y1="22" x2="47" y2="22"/><line x1="32" y1="27" x2="48" y2="27"/>
        <line x1="32" y1="32" x2="48" y2="32"/><line x1="33" y1="37" x2="47" y2="37"/>
      </g>
      <path d="M24 35 Q24 53 40 53 Q56 53 56 35" fill="none" stroke="#94a3b8" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="38" y="53" width="4" height="12" fill="#94a3b8"/>
      <rect x="27" y="64" width="26" height="5" rx="2.5" fill="#cbd5e1"/>
      <circle cx="62" cy="18" r="4" fill="#ef4444"/>
      <circle cx="62" cy="18" r="7" fill="#ef4444" opacity="0.25"/>
    </svg>`,

    crane: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sa-p-crane" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#4c1d95"/><stop offset="100%" stop-color="#1e1b4b"/>
        </radialGradient>
        <linearGradient id="sa-hat" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0f172a"/><stop offset="45%" stop-color="#334155"/><stop offset="100%" stop-color="#090d16"/>
        </linearGradient>
      </defs>
      <rect width="80" height="80" fill="url(#sa-p-crane)"/>
      <circle cx="40" cy="42" r="30" fill="#fbbf24" opacity="0.08"/>
      <!-- Tailored plum coat & silk cravat -->
      <path d="M14 80 Q18 58 40 58 Q62 58 66 80 Z" fill="#6b2152"/>
      <path d="M30 58 L40 76 L50 58 Z" fill="#f8fafc"/>
      <path d="M36 60 L40 72 L44 60 Z" fill="#eab308"/>
      <path d="M28 59 L36 74 L30 78 L21 66 Z M52 59 L44 74 L50 78 L59 66 Z" fill="#50153d"/>
      <!-- Neck & sculpted head -->
      <rect x="35" y="51" width="10" height="9" rx="4" fill="#dfa978"/>
      <ellipse cx="40" cy="42" rx="15" ry="16" fill="#f3c597"/>
      <circle cx="25" cy="43" r="3" fill="#e5b082"/><circle cx="55" cy="43" r="3" fill="#e5b082"/>
      <!-- Silver sideburns & arched amused brows -->
      <path d="M25 36 Q26 42 28 45 M55 36 Q54 42 52 45" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M29 36 Q33 34 36 36" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M44 34 Q48 31 52 34" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
      <!-- Eyes + gleaming monocle -->
      <circle cx="33" cy="40" r="1.9" fill="#1e293b"/>
      <circle cx="47" cy="40" r="1.9" fill="#1e293b"/>
      <circle cx="47" cy="40" r="5.5" fill="#fef08a" fill-opacity="0.18" stroke="#f59e0b" stroke-width="1.7"/>
      <path d="M44.5 37.5 L46.5 36.2" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M52.5 42 Q55 52 51 60" fill="none" stroke="#f59e0b" stroke-width="1" stroke-dasharray="2 1.5"/>
      <!-- Silver mustache & sly smile -->
      <path d="M31 49 Q36 46 40 48 Q44 46 49 49 Q45 51 40 50 Q35 51 31 49 Z" fill="#e2e8f0"/>
      <path d="M35 52 Q40 54.5 45 51.5" fill="none" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Tall silk top hat -->
      <path d="M26 28 L28 9 Q40 6 52 9 L54 28 Z" fill="url(#sa-hat)"/>
      <rect x="26.5" y="23" width="27" height="4.5" fill="#a21caf"/>
      <rect x="17" y="27" width="46" height="4.5" rx="2.2" fill="#0f172a"/>
    </svg>`,

    barnaby: `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sa-p-barn" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stop-color="#9a3412"/><stop offset="100%" stop-color="#431407"/>
        </radialGradient>
      </defs>
      <rect width="80" height="80" fill="url(#sa-p-barn)"/>
      <circle cx="40" cy="42" r="30" fill="#fde68a" opacity="0.1"/>
      <!-- Vest, shirt & ruby bowtie -->
      <path d="M13 80 Q18 57 40 57 Q62 57 67 80 Z" fill="#1e293b"/>
      <path d="M31 57 L40 72 L49 57 Z" fill="#f8fafc"/>
      <path d="M40 61 L32 57 L32 65 Z M40 61 L48 57 L48 65 Z" fill="#dc2626"/>
      <circle cx="40" cy="61" r="2.4" fill="#991b1b"/>
      <!-- Neck & friendly warm face -->
      <rect x="35" y="50" width="10" height="9" rx="4" fill="#ca8a56"/>
      <ellipse cx="40" cy="42" rx="15" ry="15.5" fill="#e2a876"/>
      <circle cx="25" cy="43" r="3" fill="#d39663"/><circle cx="55" cy="43" r="3" fill="#d39663"/>
      <circle cx="30" cy="46" r="2.8" fill="#ea580c" opacity="0.18"/>
      <circle cx="50" cy="46" r="2.8" fill="#ea580c" opacity="0.18"/>
      <!-- Confident eyebrows & bright eyes -->
      <path d="M29 35 Q33 32.5 37 35" fill="none" stroke="#292524" stroke-width="1.9" stroke-linecap="round"/>
      <path d="M43 35 Q47 32.5 51 35" fill="none" stroke="#292524" stroke-width="1.9" stroke-linecap="round"/>
      <circle cx="33" cy="40" r="2.1" fill="#1c1917"/><circle cx="33.7" cy="39.3" r="0.7" fill="#fff"/>
      <circle cx="47" cy="40" r="2.1" fill="#1c1917"/><circle cx="47.7" cy="39.3" r="0.7" fill="#fff"/>
      <!-- Dapper mustache & big confident grin -->
      <path d="M32 47 Q40 44.5 48 47" fill="none" stroke="#292524" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M33 49 Q40 56 47 49 Z" fill="#fff" stroke="#7c2d12" stroke-width="1.2"/>
      <!-- Jaunty Fedora -->
      <g transform="rotate(-5 40 28)">
        <path d="M21 29 Q25 11 40 13 Q55 11 59 29 Z" fill="#292524"/>
        <path d="M32 14 Q40 18 48 14" fill="none" stroke="#1c1917" stroke-width="2.2"/>
        <path d="M22 25 L58 25 L59 29 L21 29 Z" fill="#f59e0b"/>
        <ellipse cx="40" cy="29.5" rx="25" ry="3.8" fill="#1c1917"/>
      </g>
    </svg>`
  };

  /* ------------------------------------------------ Expressive Avatar Hair & Faces */
  static _hairSVG(style, color) {
    switch (style) {
      case 'bob':
        return `<path d="M-13 -8 Q-14 -21 0 -21 Q14 -21 13 -8 L14 3 Q10 4 9 -3 Q4 -12 -4 -12 Q-9 -10 -9 -3 Q-10 4 -14 3 Z" fill="${color}"/>`;
      case 'spiky':
        return `<path d="M-12 -9 L-10 -18 L-5 -15 L0 -21 L5 -15 L11 -18 L12 -9 Q6 -14 0 -13 Q-6 -14 -12 -9 Z" fill="${color}"/>`;
      case 'bun':
        return `<circle cx="0" cy="-21" r="5.5" fill="${color}"/><path d="M-12 -8 Q-12 -20 0 -20 Q12 -20 12 -8 Q6 -14 0 -13 Q-6 -14 -12 -8 Z" fill="${color}"/>`;
      case 'side':
        return `<path d="M-12 -8 Q-13 -20 1 -20 Q13 -19 12 -8 Q8 -13 2 -12 Q-6 -11 -12 -8 Z" fill="${color}"/>`;
      case 'curls':
        return `<g fill="${color}"><circle cx="-9" cy="-14" r="5"/><circle cx="-3" cy="-17" r="5.5"/><circle cx="4" cy="-17" r="5.5"/><circle cx="10" cy="-13" r="4.8"/><circle cx="-11" cy="-9" r="3.6"/><circle cx="11" cy="-9" r="3.6"/></g>`;
      case 'waves':
        return `<path d="M-13 -7 Q-14 -21 0 -21 Q14 -21 13 -7 Q15 2 11 4 Q9 1 10 -6 Q5 -13 -3 -12 Q-10 -11 -10 -6 Q-9 1 -11 4 Q-15 2 -13 -7 Z" fill="${color}"/>`;
      case 'buzz':
        return `<path d="M-11 -9 Q-11 -19 0 -19 Q11 -19 11 -9 Q6 -14 0 -14 Q-6 -14 -11 -9 Z" fill="${color}"/>`;
      case 'pigtail':
        return `<circle cx="-14" cy="-11" r="4.5" fill="${color}"/><circle cx="14" cy="-11" r="4.5" fill="${color}"/><path d="M-12 -8 Q-12 -20 0 -20 Q12 -20 12 -8 Q6 -13 0 -13 Q-6 -13 -12 -8 Z" fill="${color}"/>`;
      case 'part':
        return `<path d="M-12 -8 Q-12 -20 0 -20 Q12 -20 12 -8 Q6 -12 2 -15 Q-4 -11 -12 -8 Z" fill="${color}"/>`;
      case 'afro':
        return `<circle cx="0" cy="-12" r="14.5" fill="${color}"/>`;
      default:
        return `<path d="M-12 -8 Q-12 -20 0 -20 Q12 -20 12 -8 Z" fill="${color}"/>`;
    }
  }

  static _faceMoodSVG(mood, cheek) {
    const blush = `<circle cx="-7.2" cy="-2.2" r="2.2" fill="${cheek}" opacity="0.32"/><circle cx="7.2" cy="-2.2" r="2.2" fill="${cheek}" opacity="0.32"/>`;
    switch (mood) {
      case 'happy':
        return `${blush}
          <path d="M-6.5 -6.5 Q-4.5 -9 -2.5 -6.5" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M2.5 -6.5 Q4.5 -9 6.5 -6.5" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M-4.5 -1 Q0 4.2 4.5 -1 Z" fill="#fff" stroke="#1e293b" stroke-width="1.2"/>`;
      case 'smug':
        return `
          <path d="M-7 -9.5 L-2.5 -8.5" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M2.5 -9.5 Q5 -11.5 7.5 -9" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="-4.2" cy="-6.2" r="1.6" fill="#1e293b"/><circle cx="4.8" cy="-6.2" r="1.6" fill="#1e293b"/>
          <line x1="-6.8" y1="-7.3" x2="-2" y2="-7.3" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M-3.5 0 Q1.5 2 5.2 -1.2" fill="none" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>`;
      case 'burned':
        return `
          <path d="M-7 -9.5 L-2.2 -7.8 M7 -9.5 L2.2 -7.8" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>
          <circle cx="-4.5" cy="-5.8" r="1.6" fill="#1e293b"/><circle cx="4.5" cy="-5.8" r="1.6" fill="#1e293b"/>
          <path d="M-4.2 1.8 Q0 -1.8 4.2 1.8" fill="none" stroke="#7f1d1d" stroke-width="1.6" stroke-linecap="round"/>
          <path d="M9.5 -10 Q11.5 -7 9.5 -5.5 Q7.5 -7 9.5 -10 Z" fill="#38bdf8" opacity="0.85"/>`;
      case 'thinking':
        return `${blush}
          <path d="M-6.8 -9.5 Q-4.5 -11 -2.2 -9.2" fill="none" stroke="#1e293b" stroke-width="1.4" stroke-linecap="round"/>
          <path d="M2.2 -9 L6.8 -9.5" stroke="#1e293b" stroke-width="1.4" stroke-linecap="round"/>
          <circle cx="-3.8" cy="-6.6" r="1.6" fill="#1e293b"/><circle cx="5.2" cy="-6.6" r="1.6" fill="#1e293b"/>
          <ellipse cx="1.2" cy="0.4" rx="2.2" ry="1.4" fill="none" stroke="#1e293b" stroke-width="1.4"/>`;
      case 'relieved':
        return `${blush}
          <path d="M-6.5 -6 Q-4.5 -8.5 -2.5 -6" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M2.5 -6 Q4.5 -8.5 6.5 -6" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M-4 -0.8 Q0 2.8 4 -0.8" fill="none" stroke="#1e293b" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M12 -16 L13.2 -13.2 L16 -12 L13.2 -10.8 L12 -8 L10.8 -10.8 L8 -12 L10.8 -13.2 Z" fill="#f59e0b"/>`;
      default: // neutral
        return `${blush}
          <circle cx="-4.5" cy="-6.2" r="1.7" fill="#1e293b"/><circle cx="-4" cy="-6.8" r="0.55" fill="#fff"/>
          <circle cx="4.5" cy="-6.2" r="1.7" fill="#1e293b"/><circle cx="5" cy="-6.8" r="0.55" fill="#fff"/>
          <path d="M-3.5 -0.8 Q0 2 3.5 -0.8" fill="none" stroke="#1e293b" stroke-width="1.5" stroke-linecap="round"/>`;
    }
  }

  static avatarPartsSVG(i) {
      const ch = StoryArt.CHARACTERS[i % StoryArt.CHARACTERS.length];
      const afroBack = ch.style === 'afro' ? StoryArt._hairSVG('afro', ch.hair) : '';
      const frontHair = ch.style === 'afro' ? '' : StoryArt._hairSVG(ch.style, ch.hair);
      const glasses = ch.glasses
        ? `<g fill="none" stroke="#334155" stroke-width="1.2">
             <rect x="-8" y="-8.5" width="6.2" height="4.8" rx="1.6"/>
             <rect x="1.8" y="-8.5" width="6.2" height="4.8" rx="1.6"/>
             <line x1="-1.8" y1="-6.2" x2="1.8" y2="-6.2"/>
           </g>`
        : '';
      return `
        <clipPath id="sa-avc-${i}"><circle r="27"/></clipPath>
        <circle class="ring-glow" r="33" fill="none" stroke="transparent" stroke-width="4" opacity="0.35"/>
        <circle class="ring" r="29" fill="#ffffff" stroke="#94a3b8" stroke-width="3.5"/>
        <g clip-path="url(#sa-avc-${i})">
          <circle class="av-bg" r="27" fill="#f8fafc"/>
          <g class="av-vec">
            <path d="M-21 29 Q-19 10 0 10 Q19 10 21 29 Z" fill="${ch.shirt}"/>
            <path d="M-6 10 L0 16 L6 10 Z" fill="${ch.collar}"/>
            <rect x="-3.5" y="4" width="7" height="8" rx="3" fill="${ch.skin}"/>
            ${afroBack}
            <circle cx="0" cy="-6" r="12" fill="${ch.skin}"/>
            ${frontHair}
            <g class="av-face">${StoryArt._faceMoodSVG('neutral', ch.cheek)}</g>
            ${glasses}
          </g>
          <image class="av-sprite" x="-28" y="-28" width="56" height="56" preserveAspectRatio="xMidYMid meet" style="display:none"/>
        </g>`;
    }
  static faceHTML(i, mood) {
    const ch = StoryArt.CHARACTERS[i % StoryArt.CHARACTERS.length];
    return StoryArt._faceMoodSVG(mood || 'neutral', ch.cheek);
  }

  /* ------------------------------------------------ Center Stage Props */
  static stageDefsSVG() {
    return `<defs>
      <radialGradient id="sa-stage-bg" cx="50%" cy="48%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="70%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#eef2f7"/>
      </radialGradient>
      <radialGradient id="sa-aura-gold" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.55"/>
        <stop offset="65%" stop-color="#f59e0b" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="sa-wood" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#92623a"/>
        <stop offset="30%" stop-color="#d4a373"/>
        <stop offset="68%" stop-color="#c38e5b"/>
        <stop offset="100%" stop-color="#7c4f2b"/>
      </linearGradient>
      <linearGradient id="sa-iron" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#334155"/><stop offset="50%" stop-color="#64748b"/><stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <linearGradient id="sa-vault" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#1e293b"/>
      </linearGradient>
      <linearGradient id="sa-gold-metal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#fef08a"/><stop offset="45%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/>
      </linearGradient>
      <filter id="sa-shadow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.14"/>
      </filter>
    </defs>`;
  }

  static bucketSVG() {
    return `<g id="gts-bucket" filter="url(#sa-shadow)">
      <!-- Ground shadow -->
      <ellipse cx="320" cy="276" rx="40" ry="9" fill="#0f172a" opacity="0.12"/>
      <!-- Back handle arch -->
      <path d="M283 207 Q320 154 357 207" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
      <rect x="309" y="176" width="22" height="7" rx="3.5" fill="#7c4f2b" stroke="#451a03" stroke-width="1"/>
      <!-- Wooden body -->
      <path d="M281 206 L359 206 L348 273 Q320 280 292 273 Z" fill="url(#sa-wood)" stroke="#6b4423" stroke-width="2"/>
      <!-- Wood stave seams -->
      <g stroke="#6b4423" stroke-width="1.2" opacity="0.4">
        <line x1="298" y1="208" x2="303" y2="274"/><line x1="320" y1="210" x2="320" y2="276"/><line x1="342" y1="208" x2="337" y2="274"/>
      </g>
      <!-- Iron hoops -->
      <path d="M284 226 Q320 233 356 226 L355 234 Q320 241 285 234 Z" fill="url(#sa-iron)"/>
      <path d="M289 254 Q320 261 351 254 L350 262 Q320 269 290 262 Z" fill="url(#sa-iron)"/>
      <!-- Rim & hollow interior -->
      <ellipse cx="320" cy="206" rx="39" ry="9" fill="#5c3a1e" stroke="#6b4423" stroke-width="2"/>
      <ellipse cx="320" cy="207" rx="34" ry="6.5" fill="#2c190c"/>
      <!-- Glowing coin sheen inside -->
      <ellipse id="gts-bucket-glow" cx="320" cy="208" rx="28" ry="4.5" fill="#fbbf24" opacity="0" style="transition:opacity .4s"/>
    </g>`;
  }

  static lockboxSVG() {
    return `<g id="gts-lockbox" filter="url(#sa-shadow)" style="opacity:0;transition:opacity .5s">
      <ellipse cx="320" cy="278" rx="48" ry="10" fill="#0f172a" opacity="0.16"/>
      <!-- Animated gold shackle -->
      <g id="gts-shackle" style="transition:transform .55s cubic-bezier(.34,1.56,.64,1)">
        <path d="M303 214 V194 a17 17 0 0 1 34 0 V214" fill="none" stroke="url(#sa-gold-metal)" stroke-width="7.5" stroke-linecap="round"/>
      </g>
      <!-- Armored Escrow Chest -->
      <rect x="274" y="209" width="92" height="66" rx="11" fill="url(#sa-vault)" stroke="url(#sa-gold-metal)" stroke-width="3.2"/>
      <path d="M276 226 H364" stroke="#f59e0b" stroke-width="2" opacity="0.65"/>
      <!-- Corner brass rivets -->
      <g fill="#fbbf24">
        <circle cx="283" cy="218" r="2.2"/><circle cx="357" cy="218" r="2.2"/>
        <circle cx="283" cy="266" r="2.2"/><circle cx="357" cy="266" r="2.2"/>
      </g>
      <!-- Center Escrow Dial & Keyhole -->
      <circle cx="320" cy="247" r="14" fill="#0f172a" stroke="url(#sa-gold-metal)" stroke-width="2.6"/>
      <circle id="gts-lock-led" cx="320" cy="244" r="4.2" fill="#f59e0b"/>
      <path d="M318.2 246 L317 254 H323 L321.8 246 Z" fill="#f59e0b"/>
      <text x="320" y="221" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fef08a" letter-spacing=".12em">ESCROW 10/10</text>
    </g>`;
  }

  /* ------------------------------------------------ Visual Explainer Diagrams */

  /**
   * Visualizes WHY giving feels like a trap:
   * Ben puts in $1 -> x5 -> $5 -> split 10 ways -> only $0.50 returns to Ben while $4.50 goes to others.
   * Plus side-by-side bar comparison for any k (0..9) other givers.
   */
  static splitDiagramSVG(k) {
    const giveNet = 0.5 * k - 0.5;
    const keepNet = 0.5 * k;
    const fmt = v => (v < 0 ? '−$' : '+$') + Math.abs(v).toFixed(2);
    const barW = v => Math.max(8, Math.min(130, ((v + 1) / 5.5) * 130));
    const fanLines = Array.from({ length: 9 }, (_, i) => {
      const y = 14 + i * 11;
      return `<path d="M168 58 C196 58 202 ${y} 232 ${y}" fill="none" stroke="#94a3b8" stroke-width="1.4" opacity="0.65"/>
              <circle cx="235" cy="${y}" r="3.2" fill="#64748b"/>`;
    }).join('');

    return `<svg viewBox="0 0 320 218" class="gts-chart" xmlns="http://www.w3.org/2000/svg">
      <!-- Top Diagram: Where Ben's $1 goes -->
      <rect x="4" y="4" width="312" height="112" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="14" y="21" font-size="10" font-weight="800" fill="#475569" letter-spacing=".04em">WHERE BEN'S $1 ACTUALLY GOES</text>
      <!-- Ben's $1 pill -->
      <rect x="14" y="41" width="54" height="34" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="41" y="56" text-anchor="middle" font-size="13" font-weight="900" fill="#92400e">-$1.00</text>
      <text x="41" y="68" text-anchor="middle" font-size="8.5" font-weight="700" fill="#b45309">Ben gives</text>
      <!-- Arrow to x5 -->
      <path d="M70 58 H96" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="94,53 103,58 94,63" fill="#f59e0b"/>
      <!-- x5 Multiplier node -->
      <circle cx="135" cy="58" r="28" fill="#fef9c3" stroke="#eab308" stroke-width="2.2"/>
      <text x="135" y="54" text-anchor="middle" font-size="10" font-weight="800" fill="#a16207">×5 POT</text>
      <text x="135" y="69" text-anchor="middle" font-size="14" font-weight="900" fill="#854d0e">$5.00</text>
      <!-- Fan out to 9 others -->
      ${fanLines}
      <text x="244" y="50" font-size="11" font-weight="800" fill="#475569">9 others</text>
      <text x="244" y="64" font-size="12" font-weight="900" fill="#0f766e">+$4.50</text>
      <text x="244" y="76" font-size="9" fill="#64748b">($0.50 each)</text>
      <!-- Loop back to Ben: only $0.50 -->
      <path d="M126 86 C112 106 58 106 44 79" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4 2.5"/>
      <polygon points="40,83 43,75 49,81" fill="#dc2626"/>
      <rect x="63" y="92" width="118" height="19" rx="9" fill="#fee2e2" stroke="#fca5a5"/>
      <text x="122" y="105" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">Only +$0.50 returns! (−50¢)</text>

      <!-- Bottom Comparison: Give vs Keep with k others -->
      <rect x="4" y="124" width="312" height="90" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
      <text x="14" y="142" font-size="10.5" font-weight="800" fill="#334155">If <tspan fill="#0284c7">${k} of the other 9</tspan> chip in:</text>
      <!-- Give Bar -->
      <text x="14" y="166" font-size="11" font-weight="700" fill="#15803d">Ben Gives</text>
      <rect x="88" y="154" width="${barW(giveNet)}" height="18" rx="5" fill="${giveNet < 0 ? '#ef4444' : '#22c55e'}"/>
      <text x="${94 + barW(giveNet)}" y="167" font-size="11.5" font-weight="800" fill="${giveNet < 0 ? '#dc2626' : '#15803d'}">${fmt(giveNet)}</text>
      <!-- Keep Bar -->
      <text x="14" y="195" font-size="11" font-weight="700" fill="#c2410c">Ben Keeps</text>
      <rect x="88" y="183" width="${barW(keepNet)}" height="18" rx="5" fill="#f97316"/>
      <text x="${94 + barW(keepNet)}" y="196" font-size="11.5" font-weight="800" fill="#c2410c">${fmt(keepNet)}  ★ +$0.50 better</text>
    </svg>`;
  }

  /**
   * Visualizes Nash Equilibrium as a physical landscape:
   * 'unstable' -> ball perched on Hilltop (All Give) about to roll down
   * 'valley'   -> ball trapped in Valley (Nobody Gives)
   * 'contract' -> Escrow Vault carves a deep new valley under All Sign (+$3.75)
   */
  static landscapeSVG(mode) {
    const isContract = mode === 'contract';
    const isHill = mode === 'unstable';
    if (!isContract) {
      // Hill on left (x=88, y=54), deep valley on right (x=232, y=132)
      const ballX = isHill ? 88 : 232;
      const ballY = isHill ? 43 : 121;
      const ballCol = isHill ? '#22c55e' : '#f97316';
      return `<svg viewBox="0 0 320 176" class="gts-chart" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sa-hill-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#f1f5f9" stop-opacity="0.95"/>
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="316" height="172" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>
        <!-- Sky label -->
        <text x="160" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isHill ? '#b91c1c' : '#334155'}" letter-spacing=".04em">
          ${isHill ? '✘ UNSTABLE HILLTOP — TEMPTATION PULLS DOWNHILL' : '✔ NASH VALLEY — TRAPPED AT ZERO'}
        </text>
        <!-- Terrain curve -->
        <path d="M16 112 C46 112 52 54 88 54 C132 54 166 134 232 134 C272 134 286 82 304 74 L304 164 L16 164 Z" fill="url(#sa-hill-fill)"/>
        <path d="M16 112 C46 112 52 54 88 54 C132 54 166 134 232 134 C272 134 286 82 304 74" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
        <!-- Motion arrow -->
        ${isHill
          ? `<path d="M108 55 Q148 72 174 104" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>
             <polygon points="178,109 169,104 176,98" fill="#dc2626"/>
             <text x="165" y="74" font-size="9.5" font-weight="800" fill="#dc2626">Keep: +$0.50!</text>`
          : `<path d="M214 118 Q192 104 178 90" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
             <text x="180" y="84" text-anchor="middle" font-size="9" font-weight="800" fill="#b91c1c">Give alone: −$0.50</text>
             <text x="232" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">Stuck here</text>`}
        <!-- The Marble -->
        <circle cx="${ballX}" cy="${ballY}" r="11" fill="${ballCol}" stroke="#fff" stroke-width="2.5"/>
        <circle cx="${ballX - 3}" cy="${ballY - 3}" r="3" fill="#fff" opacity="0.55"/>
        <!-- Labels under terrain -->
        <text x="88" y="151" text-anchor="middle" font-size="10" font-weight="800" fill="#15803d">All Give (+$4)</text>
        <text x="88" y="162" text-anchor="middle" font-size="8.5" fill="#dc2626">Unstable Peak</text>
        <text x="232" y="151" text-anchor="middle" font-size="10" font-weight="800" fill="#c2410c">Nobody Gives ($0)</text>
        <text x="232" y="162" text-anchor="middle" font-size="8.5" fill="#475569">Nash Equilibrium</text>
      </svg>`;
    }

    // Contract reshaped landscape: Deep golden-emerald valley on LEFT under "All Sign (+$3.75)"!
    return `<svg viewBox="0 0 320 176" class="gts-chart" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sa-new-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#86efac" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#ecfdf5" stop-opacity="0.95"/>
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="316" height="172" rx="12" fill="#f0fdf4" stroke="#86efac"/>
      <text x="160" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534" letter-spacing=".04em">
        ✔ RULE RESHAPED THE LANDSCAPE!
      </text>
      <!-- Deep valley on LEFT (x=96, y=132), high peak/cliff for refusing on RIGHT -->
      <path d="M16 66 C42 74 58 134 96 134 C146 134 176 58 232 58 C272 58 286 92 304 96 L304 164 L16 164 Z" fill="url(#sa-new-land)"/>
      <path d="M16 66 C42 74 58 134 96 134 C146 134 176 58 232 58 C272 58 286 92 304 96" fill="none" stroke="#15803d" stroke-width="3" stroke-linecap="round"/>
      <!-- Steep cost of refusing -->
      <path d="M116 122 Q154 96 184 68" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="176" y="106" font-size="9.5" font-weight="800" fill="#b91c1c">Refuse: −$3.75!</text>
      <!-- Settled Marble -->
      <circle cx="96" cy="121" r="11" fill="#16a34a" stroke="#fef08a" stroke-width="3"/>
      <circle cx="93" cy="118" r="3" fill="#fff" opacity="0.6"/>
      <!-- Labels -->
      <text x="96" y="151" text-anchor="middle" font-size="10" font-weight="800" fill="#166534">All Sign (+$3.75)</text>
      <text x="96" y="162" text-anchor="middle" font-size="8.5" fill="#15803d">New Nash Equilibrium ✔</text>
      <text x="234" y="151" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">Refuse ($0)</text>
      <text x="234" y="162" text-anchor="middle" font-size="8.5" fill="#94a3b8">No free-ride left</text>
    </svg>`;
  }

  /**
   * Illustrated visual cards for the Real-World / Mechanism Design finale
   */
  static bridgeCardSVG(kind) {
    if (kind === 'voting') {
      return `<svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="14" fill="#eff6ff"/>
        <rect x="14" y="28" width="36" height="24" rx="5" fill="#2563eb"/>
        <rect x="22" y="31" width="20" height="3.5" rx="1.5" fill="#1e3a8a"/>
        <rect x="25" y="12" width="14" height="19" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
        <path d="M29 21 L31.5 23.5 L36 18" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="48" cy="48" r="9" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
        <path d="M45 48 V46 a3 3 0 0 1 6 0 V48" fill="none" stroke="#fff" stroke-width="1.6"/>
        <rect x="44" y="48" width="8" height="5" rx="1" fill="#fff"/>
      </svg>`;
    }
    if (kind === 'commons') {
      return `<svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
        <rect width="64" height="64" rx="14" fill="#ecfdf5"/>
        <circle cx="32" cy="32" r="20" fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5 3"/>
        <circle cx="32" cy="32" r="10" fill="#10b981"/>
        <text x="32" y="36" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">×5</text>
        <circle cx="32" cy="12" r="4.5" fill="#0ea5e9"/><circle cx="50" cy="42" r="4.5" fill="#f59e0b"/>
        <circle cx="14" cy="42" r="4.5" fill="#8b5cf6"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 64 64" width="52" height="52" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" rx="14" fill="#fef3c7"/>
      <path d="M12 44 Q24 44 32 24 Q40 44 52 44" fill="none" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <circle cx="32" cy="18" r="6" fill="#16a34a"/>
      <path d="M22 50 H42" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }
}

globalThis.StoryArt = StoryArt;
if (typeof module !== 'undefined' && module.exports) module.exports = StoryArt;