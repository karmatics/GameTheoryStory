/*
 * AssetAtlas — Precision 10x7 Sprite Sheet Generator (SVG -> PNG Clipboard)
 * and Alpha-Aware Runtime Slicer for "The Dollar in the Bucket".
 *
 * Grid Geometry (10 cols x 7 rows, uniform square cells, zero baked text):
 *   Cols 0..9 : Ana, Ben, Cora, Dev, Eli, Fay, Gus, Hana, Ivo, Jo
 *   Rows 0..5 : neutral, happy, smug, burned, thinking, relieved
 *   Row  6    : crane, barnaby, narrator, bucket, lock_closed, lock_open,
 *               coin_1, coin_5, voting, commons
 */
class AssetAtlas {
  static COLS = 10;
  static ROWS = 7;
  static CELL = 200; // 2000 x 1400 exact 10:7 PNG output
  static MOODS = ['neutral', 'happy', 'smug', 'burned', 'thinking', 'relieved'];
  static PROPS = [
    'crane', 'barnaby', 'narrator', 'bucket', 'lock_closed',
    'lock_open', 'coin_1', 'coin_5', 'voting', 'commons'
  ];
  static PROP_LABELS = [
    'Mr. Crane', 'Barnaby', 'Narrator', 'Bucket', 'Vault Locked',
    'Vault Open', '$1 Coin', '$5 Coin', 'Ballot Box', 'Commons'
  ];

  constructor() {
    this.ready = false;
    this.chars = Array.from({ length: 10 }, () => ({}));
    this.props = {};
    this.sourceDataUrl = null;
    this.opts = { autoCenter: true, insetPct: 3 };
  }

  /* ------------------------------------------------ Lookup API */
  char(i, mood) {
    if (!this.ready) return null;
    const row = this.chars[i];
    if (!row) return null;
    return row[mood] || row.neutral || null;
  }

  prop(key) {
    if (!this.ready) return null;
    return this.props[key] || null;
  }

  /* ------------------------------------------------ Clean Floating SVG Sprites (NO square backdrops!) */
  static _charCellSVG(i, mood) {
    const ch = StoryArt.CHARACTERS[i];
    const afroBack = ch.style === 'afro' ? StoryArt._hairSVG('afro', ch.hair) : '';
    const frontHair = ch.style === 'afro' ? '' : StoryArt._hairSVG(ch.style, ch.hair);
    const glasses = ch.glasses
      ? `<g fill="none" stroke="#334155" stroke-width="1.3">
           <rect x="-8" y="-8.5" width="6.2" height="4.8" rx="1.6"/>
           <rect x="1.8" y="-8.5" width="6.2" height="4.8" rx="1.6"/>
           <line x1="-1.8" y1="-6.2" x2="1.8" y2="-6.2"/>
         </g>`
      : '';
    // Clean floating head-and-shoulders bust centered inside 200x200 cell (generous padding)
    return `<g transform="translate(100,104) scale(2.85)">
      <path d="M-20 23 Q-18 8 0 8 Q18 8 20 23 Q10 26 0 26 Q-10 26 -20 23 Z" fill="${ch.shirt}"/>
      <path d="M-6 8.5 L0 14.5 L6 8.5 Z" fill="${ch.collar}"/>
      <rect x="-3.5" y="3.5" width="7" height="7.5" rx="3" fill="${ch.skin}"/>
      ${afroBack}
      <circle cx="0" cy="-6" r="12" fill="${ch.skin}"/>
      ${frontHair}
      ${StoryArt._faceMoodSVG(mood, ch.cheek)}
      ${glasses}
    </g>`;
  }

  static _propCellSVG(key) {
    switch (key) {
      case 'crane':
        return `<g transform="translate(100,104) scale(1.95)">
          <path d="M-26 32 Q-22 14 0 14 Q22 14 26 32 Q13 36 0 36 Q-13 36 -26 32 Z" fill="#6b2152"/>
          <path d="M-10 14 L0 31 L10 14 Z" fill="#f8fafc"/>
          <path d="M-4 16 L0 28 L4 16 Z" fill="#eab308"/>
          <rect x="-5" y="7" width="10" height="9" rx="4" fill="#dfa978"/>
          <ellipse cx="0" cy="-2" rx="15" ry="16" fill="#f3c597"/>
          <circle cx="-15" cy="-1" r="3" fill="#e5b082"/><circle cx="15" cy="-1" r="3" fill="#e5b082"/>
          <path d="M-15 -8 Q-14 -2 -12 1 M15 -8 Q14 -2 12 1" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M-11 -8 Q-7 -10 -4 -8 M4 -10 Q8 -13 12 -10" fill="none" stroke="#475569" stroke-width="1.8" stroke-linecap="round"/>
          <circle cx="-7" cy="-4" r="1.9" fill="#1e293b"/><circle cx="7" cy="-4" r="1.9" fill="#1e293b"/>
          <circle cx="7" cy="-4" r="5.5" fill="#fef08a" fill-opacity="0.22" stroke="#f59e0b" stroke-width="1.8"/>
          <path d="M12.5 -2 Q15 8 11 16" fill="none" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="2 1.5"/>
          <path d="M-9 5 Q-4 2 0 4 Q4 2 9 5 Q5 7 0 6 Q-5 7 -9 5 Z" fill="#e2e8f0"/>
          <path d="M-5 8 Q0 10.5 5 7.5" fill="none" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round"/>
          <path d="M-14 -16 L-12 -35 Q0 -38 12 -35 L14 -16 Z" fill="#1e293b"/>
          <rect x="-13.5" y="-21" width="27" height="4.5" fill="#a21caf"/>
          <rect x="-23" y="-17" width="46" height="4.5" rx="2.2" fill="#0f172a"/>
        </g>`;

      case 'barnaby':
        return `<g transform="translate(100,104) scale(1.95)">
          <path d="M-27 32 Q-22 13 0 13 Q22 13 27 32 Q13 36 0 36 Q-13 36 -27 32 Z" fill="#1e293b"/>
          <path d="M-9 13 L0 28 L9 13 Z" fill="#f8fafc"/>
          <path d="M0 17 L-8 13 L-8 21 Z M0 17 L8 13 L8 21 Z" fill="#dc2626"/>
          <circle cx="0" cy="17" r="2.4" fill="#991b1b"/>
          <rect x="-5" y="6" width="10" height="9" rx="4" fill="#ca8a56"/>
          <ellipse cx="0" cy="-2" rx="15" ry="15.5" fill="#e2a876"/>
          <circle cx="-15" cy="-1" r="3" fill="#d39663"/><circle cx="15" cy="-1" r="3" fill="#d39663"/>
          <path d="M-11 -9 Q-7 -11.5 -3 -9 M3 -9 Q7 -11.5 11 -9" fill="none" stroke="#292524" stroke-width="1.9" stroke-linecap="round"/>
          <circle cx="-7" cy="-4" r="2.1" fill="#1c1917"/><circle cx="7" cy="-4" r="2.1" fill="#1c1917"/>
          <path d="M-8 3 Q0 0.5 8 3" fill="none" stroke="#292524" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M-7 5 Q0 12 7 5 Z" fill="#fff" stroke="#7c2d12" stroke-width="1.2"/>
          <g transform="rotate(-5 0 -16)">
            <path d="M-19 -15 Q-15 -33 0 -31 Q15 -33 19 -15 Z" fill="#292524"/>
            <path d="M-18 -19 L18 -19 L19 -15 L-19 -15 Z" fill="#f59e0b"/>
            <ellipse cx="0" cy="-14.5" rx="25" ry="3.8" fill="#1c1917"/>
          </g>
        </g>`;

      case 'narrator':
        return `<g transform="translate(100,104) scale(2.15)">
          <rect x="-10" y="-28" width="20" height="34" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
          <g stroke="#64748b" stroke-width="1.5" stroke-linecap="round">
            <line x1="-7" y1="-20" x2="7" y2="-20"/><line x1="-8" y1="-14" x2="8" y2="-14"/>
            <line x1="-8" y1="-8" x2="8" y2="-8"/><line x1="-7" y1="-2" x2="7" y2="-2"/>
          </g>
          <path d="M-16 -6 Q-16 14 0 14 Q16 14 16 -6" fill="none" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="-2.2" y="14" width="4.4" height="12" fill="#475569"/>
          <rect x="-14" y="25" width="28" height="5.5" rx="2.7" fill="#334155"/>
        </g>`;

      case 'bucket':
        return `<g transform="translate(100,108) scale(1.38)">
          <path d="M-37 -24 Q0 -78 37 -24" fill="none" stroke="#475569" stroke-width="4.5" stroke-linecap="round"/>
          <rect x="-11" y="-56" width="22" height="8" rx="4" fill="#7c4f2b" stroke="#451a03" stroke-width="1"/>
          <path d="M-39 -25 L39 -25 L28 43 Q0 50 -28 43 Z" fill="url(#sa-wood)" stroke="#6b4423" stroke-width="2.2"/>
          <g stroke="#6b4423" stroke-width="1.3" opacity="0.45">
            <line x1="-22" y1="-23" x2="-17" y2="44"/><line x1="0" y1="-21" x2="0" y2="46"/><line x1="22" y1="-23" x2="17" y2="44"/>
          </g>
          <path d="M-36 -5 Q0 2 36 -5 L35 4 Q0 11 -35 4 Z" fill="url(#sa-iron)"/>
          <path d="M-31 23 Q0 30 31 23 L30 32 Q0 39 -30 32 Z" fill="url(#sa-iron)"/>
          <ellipse cx="0" cy="-25" rx="39" ry="9.5" fill="#5c3a1e" stroke="#6b4423" stroke-width="2"/>
          <ellipse cx="0" cy="-24" rx="34" ry="6.8" fill="#2c190c"/>
        </g>`;

      case 'lock_closed':
        return `<g transform="translate(100,112) scale(1.32)">
          <path d="M-19 -20 V-42 a19 19 0 0 1 38 0 V-20" fill="none" stroke="url(#sa-gold-metal)" stroke-width="9" stroke-linecap="round"/>
          <rect x="-46" y="-22" width="92" height="68" rx="12" fill="url(#sa-vault)" stroke="url(#sa-gold-metal)" stroke-width="3.8"/>
          <path d="M-44 -5 H44" stroke="#f59e0b" stroke-width="2.2" opacity="0.65"/>
          <circle cx="-36" cy="-13" r="2.6" fill="#fbbf24"/><circle cx="36" cy="-13" r="2.6" fill="#fbbf24"/>
          <circle cx="-36" cy="36" r="2.6" fill="#fbbf24"/><circle cx="36" cy="36" r="2.6" fill="#fbbf24"/>
          <circle cx="0" cy="17" r="16" fill="#0f172a" stroke="url(#sa-gold-metal)" stroke-width="3"/>
          <circle cx="0" cy="14" r="4.8" fill="#f59e0b"/>
          <path d="M-2.2 16 L-3.6 25 H3.6 L2.2 16 Z" fill="#f59e0b"/>
        </g>`;

      case 'lock_open':
        return `<g transform="translate(100,118) scale(1.32)">
          <g transform="translate(0,-16)">
            <path d="M-19 -20 V-42 a19 19 0 0 1 38 0 V-26" fill="none" stroke="url(#sa-gold-metal)" stroke-width="9" stroke-linecap="round"/>
          </g>
          <rect x="-46" y="-22" width="92" height="68" rx="12" fill="url(#sa-vault)" stroke="#22c55e" stroke-width="3.8"/>
          <path d="M-44 -5 H44" stroke="#4ade80" stroke-width="2.2" opacity="0.7"/>
          <circle cx="-36" cy="-13" r="2.6" fill="#4ade80"/><circle cx="36" cy="-13" r="2.6" fill="#4ade80"/>
          <circle cx="-36" cy="36" r="2.6" fill="#4ade80"/><circle cx="36" cy="36" r="2.6" fill="#4ade80"/>
          <circle cx="0" cy="17" r="16" fill="#0f172a" stroke="#22c55e" stroke-width="3"/>
          <circle cx="0" cy="14" r="5" fill="#22c55e"/>
          <path d="M-2.2 16 L-3.6 25 H3.6 L2.2 16 Z" fill="#22c55e"/>
        </g>`;

      case 'coin_1':
        return `<g transform="translate(100,100) scale(4.2)">
          <circle r="14" fill="url(#sa-gold-metal)" stroke="#92400e" stroke-width="1.6"/>
          <circle r="10.8" fill="none" stroke="#fef08a" stroke-width="1.2"/>
          <path d="M0 -6.5 V6.5 M3.5 -3.6 C3.5 -5.8 -3.5 -5.8 -3.5 -2.5 C-3.5 0.5 3.5 0.2 3.5 3.1 C3.5 5.8 -3.5 5.8 -3.5 3.4" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
        </g>`;

      case 'coin_5':
        return `<g transform="translate(100,100) scale(4.2)">
          <circle r="14.5" fill="#fde047" stroke="#b45309" stroke-width="1.7"/>
          <circle r="11.4" fill="#facc15" stroke="#fef9c3" stroke-width="1.3"/>
          <path d="M3.6 -5.5 H-3.2 L-3.8 -0.8 C-1.8 -2.1 3.8 -1.8 3.8 2.2 C3.8 5.4 -1.6 6.2 -4 3.8" fill="none" stroke="#78350f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`;

      case 'voting':
        return `<g transform="translate(100,104) scale(2.4)">
          <rect x="-22" y="-4" width="44" height="30" rx="5" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.6"/>
          <rect x="-12" y="0" width="24" height="4" rx="1.5" fill="#1e3a8a"/>
          <rect x="-9" y="-23" width="18" height="23" rx="2" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
          <path d="M-4 -12 L-1 -9 L5 -16" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="19" cy="19" r="10" fill="#f59e0b" stroke="#fff" stroke-width="2"/>
          <path d="M16 19 V16.5 a3 3 0 0 1 6 0 V19" fill="none" stroke="#fff" stroke-width="1.8"/>
          <rect x="15" y="19" width="8" height="5.5" rx="1.2" fill="#fff"/>
        </g>`;

      case 'commons':
        return `<g transform="translate(100,100) scale(2.4)">
          <circle r="22" fill="none" stroke="#10b981" stroke-width="2.8" stroke-dasharray="5 3"/>
          <circle r="11" fill="#10b981"/>
          <circle cx="0" cy="-22" r="5.5" fill="#0ea5e9"/>
          <circle cx="19" cy="11" r="5.5" fill="#f59e0b"/>
          <circle cx="-19" cy="11" r="5.5" fill="#8b5cf6"/>
        </g>`;

      default:
        return '';
    }
  }

  /**
   * Builds the exact 2000x1400 text-free SVG guide sheet (10 cols x 7 rows).
   */
  static buildGuideSVG({ bg = '#ffffff', showGuides = false } = {}) {
    const W = AssetAtlas.COLS * AssetAtlas.CELL;
    const H = AssetAtlas.ROWS * AssetAtlas.CELL;
    const C = AssetAtlas.CELL;
    let body = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      ${StoryArt.stageDefsSVG()}
      <rect width="${W}" height="${H}" fill="${bg}"/>`;

    if (showGuides) {
      let g = '<g stroke="#94a3b8" stroke-width="1" stroke-dasharray="6 6" opacity="0.35">';
      for (let c = 1; c < AssetAtlas.COLS; c++) g += `<line x1="${c * C}" y1="0" x2="${c * C}" y2="${H}"/>`;
      for (let r = 1; r < AssetAtlas.ROWS; r++) g += `<line x1="0" y1="${r * C}" x2="${W}" y2="${r * C}"/>`;
      g += '</g>';
      body += g;
    }

    // Rows 0..5: 10 characters x 6 moods
    for (let r = 0; r < AssetAtlas.MOODS.length; r++) {
      const mood = AssetAtlas.MOODS[r];
      for (let c = 0; c < AssetAtlas.COLS; c++) {
        body += `<g transform="translate(${c * C},${r * C})">${AssetAtlas._charCellSVG(c, mood)}</g>`;
      }
    }

    // Row 6: 10 props & portraits
    for (let c = 0; c < AssetAtlas.PROPS.length; c++) {
      body += `<g transform="translate(${c * C},${6 * C})">${AssetAtlas._propCellSVG(AssetAtlas.PROPS[c])}</g>`;
    }

    body += '</svg>';
    return body;
  }

  static async renderGuideCanvas(opts = {}) {
    const W = AssetAtlas.COLS * AssetAtlas.CELL;
    const H = AssetAtlas.ROWS * AssetAtlas.CELL;
    const svgText = AssetAtlas.buildGuideSVG(opts);
    const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    try {
      const img = await new Promise((resolve, reject) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = url;
      });
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, W, H);
      return canvas;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  static geminiPrompt(bgName = 'pure solid white (#FFFFFF)') {
    return `Recreate this exact 10-column by 7-row sprite sheet in rich, polished 3D Pixar-style illustration with soft studio lighting.
CRITICAL GEOMETRY RULES:
1. Keep every single item centered inside its exact same grid cell (10 columns wide × 7 rows tall, identical aspect ratio and scale) with generous blank margin around every object so neighbors never touch.
2. Strict character consistency down each column: Columns 1–10 are the 10 distinct people; Rows 1–6 are their 6 expressions from top to bottom (1: neutral friendly, 2: big happy smile, 3: smug side-eye smirk, 4: stressed/frustrated frown, 5: curious thinking look, 6: relieved closed-eye happy smile). Keep each person's face, hair, glasses, and shirt 100% consistent down their column!
3. Bottom Row 7 contains 10 standalone 3D objects/portraits (left to right): eccentric wealthy gentleman in top hat & monocle, friendly broker in fedora & red bowtie, vintage broadcast microphone, wooden bucket with iron hoops, armored navy-and-gold locked padlock vault, same vault unlocked with raised shackle and glowing green keyhole, shiny gold $1 coin, shiny gold 5 coin, blue ballot box with golden lock, and green collaborative network emblem.
4. Background MUST be 100% flat ${bgName} with NO shadows cast onto the background, NO grid lines, NO borders, NO frames, and NO text labels anywhere.`;
  }

  /* ------------------------------------------------ Alpha-Aware Runtime Slicer */
  sliceImage(img, opts = {}) {
    const autoCenter = opts.autoCenter !== undefined ? opts.autoCenter : this.opts.autoCenter;
    const insetPct = opts.insetPct !== undefined ? opts.insetPct : this.opts.insetPct;
    this.opts = { autoCenter, insetPct };

    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) throw new Error('Invalid image dimensions.');

    const src = document.createElement('canvas');
    src.width = iw;
    src.height = ih;
    const sctx = src.getContext('2d', { willReadFrequently: true });
    sctx.drawImage(img, 0, 0);

    const cw = iw / AssetAtlas.COLS;
    const ch = ih / AssetAtlas.ROWS;
    const outSize = 220;
    const out = document.createElement('canvas');
    out.width = outSize;
    out.height = outSize;
    const octx = out.getContext('2d');

    const extractCell = (col, row, padFrac = 0.05) => {
      const mX = cw * (insetPct / 100);
      const mY = ch * (insetPct / 100);
      const sx = Math.max(0, Math.floor(col * cw + mX));
      const sy = Math.max(0, Math.floor(row * ch + mY));
      const sw = Math.max(1, Math.floor(cw - mX * 2));
      const sh = Math.max(1, Math.floor(ch - mY * 2));

      let bx = 0, by = 0, bw = sw, bh = sh;
      if (autoCenter) {
        const data = sctx.getImageData(sx, sy, sw, sh).data;
        let minX = sw, minY = sh, maxX = -1, maxY = -1;
        for (let y = 0; y < sh; y++) {
          const rowOff = y * sw * 4;
          for (let x = 0; x < sw; x++) {
            if (data[rowOff + x * 4 + 3] > 18) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
        if (maxX >= minX && maxY >= minY) {
          bx = minX; by = minY;
          bw = maxX - minX + 1;
          bh = maxY - minY + 1;
        }
      }

      octx.clearRect(0, 0, outSize, outSize);
      const avail = outSize * (1 - padFrac * 2);
      const scale = Math.min(avail / bw, avail / bh);
      const dw = bw * scale;
      const dh = bh * scale;
      const dx = (outSize - dw) / 2;
      const dy = (outSize - dh) / 2;
      octx.drawImage(src, sx + bx, sy + by, bw, bh, dx, dy, dw, dh);
      return out.toDataURL('image/png');
    };

    const nextChars = Array.from({ length: 10 }, () => ({}));
    for (let r = 0; r < AssetAtlas.MOODS.length; r++) {
      const mood = AssetAtlas.MOODS[r];
      for (let c = 0; c < AssetAtlas.COLS; c++) {
        nextChars[c][mood] = extractCell(c, r, 0.04);
      }
    }

    const nextProps = {};
    for (let c = 0; c < AssetAtlas.PROPS.length; c++) {
      nextProps[AssetAtlas.PROPS[c]] = extractCell(c, 6, 0.05);
    }

    this.chars = nextChars;
    this.props = nextProps;
    this.ready = true;
    return this;
  }

  async loadFromUrl(url, opts) {
    const img = await new Promise((resolve, reject) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = url;
    });
    this.sourceDataUrl = url;
    return this.sliceImage(img, opts);
  }

  clear() {
    this.ready = false;
    this.chars = Array.from({ length: 10 }, () => ({}));
    this.props = {};
    this.sourceDataUrl = null;
  }

  /* ------------------------------------------------ IndexedDB Persistence */
  static _idb(mode, fn) {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') return resolve(null);
      const req = indexedDB.open('GameTheoryStoryAssets', 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains('atlas')) req.result.createObjectStore('atlas');
      };
      req.onerror = () => resolve(null);
      req.onsuccess = () => {
        const db = req.result;
        const tx = db.transaction('atlas', mode);
        const store = tx.objectStore('atlas');
        const r = fn(store);
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => resolve(null);
      };
    });
  }

  static saveCached(dataUrl, opts) {
    return AssetAtlas._idb('readwrite', s => s.put({ dataUrl, opts }, 'main'));
  }

  static loadCached() {
    return AssetAtlas._idb('readonly', s => s.get('main'));
  }

  static clearCached() {
    return AssetAtlas._idb('readwrite', s => s.delete('main'));
  }

  static openStudio({ atlas, onApply, onReset }) {
      const overlay = document.createElement('div');
      overlay.className = 'gts-modal-overlay';
      overlay.style.zIndex = '10050';

      let guideBg = '#ffffff';
      let showGuides = false;
      let uploadedImg = null;
      let uploadedUrl = atlas.sourceDataUrl || null;
      let autoCenter = atlas.opts.autoCenter;
      let insetPct = atlas.opts.insetPct;

      overlay.innerHTML = `
        <div class="gts-modal-box" style="max-width:860px;max-height:92vh;overflow:auto;padding:18px 20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid #e2e8f0;padding-bottom:8px">
            <div>
              <h3 style="margin:0;font-size:18px;color:#0f172a">🧩 Sprite Asset Studio <span style="font-size:12px;font-weight:600;color:#64748b">10×7 Precision Atlas (2000×1400)</span></h3>
              <div style="font-size:12px;color:#64748b;margin-top:2px">1) Copy clean text-free guide PNG → 2) Transform in Gemini & extract alpha → 3) Paste transparent PNG back here to auto-slice at runtime.</div>
            </div>
            <button type="button" class="as-close" style="border:0;background:none;font-size:22px;cursor:pointer;color:#64748b;padding:4px 8px">✕</button>
          </div>

          <div style="display:flex;gap:8px;margin-bottom:12px">
            <button type="button" class="as-tab on" data-t="export" style="flex:1;padding:8px;border-radius:9px;border:1.5px solid #0f172a;background:#0f172a;color:#fff;font-weight:700;cursor:pointer">1. Export Guide Sheet (SVG → PNG)</button>
            <button type="button" class="as-tab" data-t="import" style="flex:1;padding:8px;border-radius:9px;border:1.5px solid #cbd5e1;background:#fff;color:#334155;font-weight:700;cursor:pointer">2. Import & Slice Transparent Atlas</button>
          </div>

          <!-- TAB 1: EXPORT -->
          <div class="as-pane" data-p="export">
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px;font-size:12px">
              <label style="font-weight:700;color:#334155">Background:
                <select class="as-bg" style="margin-left:4px;padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1">
                  <option value="#ffffff" selected>Pure White (#FFFFFF)</option>
                  <option value="#ff00ff">Chroma Magenta (#FF00FF)</option>
                  <option value="#00ff00">Chroma Green (#00FF00)</option>
                  <option value="#0f172a">Dark Slate (#0F172A)</option>
                </select>
              </label>
              <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;color:#475569">
                <input type="checkbox" class="as-guides"> Bake faint grid lines into PNG
              </label>
              <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="as-copy-png" style="padding:7px 13px;border-radius:8px;border:0;background:#0284c7;color:#fff;font-weight:700;cursor:pointer">📋 Copy Atlas PNG</button>
                <button type="button" class="as-dl-png" style="padding:7px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer">💾 Download PNG</button>
                <button type="button" class="as-copy-prompt" style="padding:7px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#fefce8;color:#854d0e;font-weight:700;cursor:pointer">✨ Copy Gemini Prompt</button>
              </div>
            </div>
            <div class="as-export-status" style="font-size:12px;color:#0284c7;min-height:18px;margin-bottom:6px;font-weight:600"></div>
            <div style="position:relative;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;background:#e2e8f0">
              <canvas class="as-preview" style="width:100%;height:auto;display:block"></canvas>
              <div style="position:absolute;inset:0;pointer-events:none;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(7,1fr);border:1px solid rgba(15,23,42,.12)">
                ${Array.from({ length: 70 }, (_, idx) => {
                  const c = idx % 10, r = Math.floor(idx / 10);
                  const lbl = r === 0 ? StoryArt.CHARACTERS[c].name : (c === 0 && r < 6 ? AssetAtlas.MOODS[r] : (r === 6 ? AssetAtlas.PROP_LABELS[c] : ''));
                  return `<div style="border:.5px dashed rgba(15,23,42,.18);position:relative">${lbl ? `<span style="position:absolute;top:1px;left:2px;font-size:9px;font-weight:800;color:rgba(15,23,42,.62);background:rgba(255,255,255,.72);padding:0 3px;border-radius:3px">${lbl}</span>` : ''}</div>`;
                }).join('')}
              </div>
            </div>
            <div style="font-size:11.5px;color:#64748b;margin-top:6px">
              Note: The tiny corner labels above are preview-only and are <b>NOT</b> included in the copied PNG.
            </div>
          </div>

          <!-- TAB 2: IMPORT & SLICE -->
          <div class="as-pane" data-p="import" hidden>
            <div class="as-drop" style="border:2px dashed #94a3b8;border-radius:12px;padding:16px;text-align:center;background:#f8fafc;cursor:pointer;margin-bottom:10px">
              <div style="font-size:14px;font-weight:800;color:#0f172a">Paste transparent PNG (Ctrl+V / Cmd+V), drag & drop, or click to pick file</div>
              <div style="font-size:12px;color:#64748b;margin-top:3px">Any resolution works — automatically sliced to 10×7 at runtime. Save as <code>assets/atlas.png</code> to bundle permanently.</div>
              <input type="file" class="as-file" accept="image/png,image/webp,image/*" hidden>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:10px;font-size:12px">
              <label style="display:inline-flex;align-items:center;gap:5px;font-weight:700;cursor:pointer">
                <input type="checkbox" class="as-autocenter" ${autoCenter ? 'checked' : ''}> Auto-center alpha
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700">
                Cell trim: <input type="range" class="as-inset" min="0" max="12" value="${insetPct}" style="width:82px"> <span class="as-inset-v">${insetPct}%</span>
              </label>
              <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap">
                <button type="button" class="as-dl-atlas" hidden style="padding:7px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#334155;font-weight:700;cursor:pointer">💾 Save atlas.png</button>
                <button type="button" class="as-reset" style="padding:7px 10px;border-radius:8px;border:1px solid #fca5a5;background:#fef2f2;color:#b91c1c;font-weight:700;cursor:pointer">↺ Use Vector SVGs</button>
                <button type="button" class="as-apply" disabled style="padding:7px 14px;border-radius:8px;border:0;background:#16a34a;color:#fff;font-weight:800;cursor:pointer;opacity:.5">✅ Apply Atlas to Story</button>
              </div>
            </div>
            <div class="as-import-status" style="font-size:12px;color:#15803d;min-height:18px;margin-bottom:6px;font-weight:600"></div>
            <!-- Live Sliced Inspector Strip -->
            <div class="as-inspector" hidden style="margin-bottom:10px;padding:8px 10px;border-radius:10px;background:#f8fafc;border:1px solid #e2e8f0">
              <div style="font-size:11px;font-weight:800;color:#475569;margin-bottom:6px;text-transform:uppercase;letter-spacing:.04em">Live Sliced Sample Check (Ben’s 6 moods + Hero Props)</div>
              <div class="as-insp-row" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"></div>
            </div>
            <div class="as-slice-wrap" hidden style="position:relative;border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;background:repeating-conic-gradient(#e2e8f0 0% 25%,#ffffff 0% 50%) 50% / 16px 16px">
              <img class="as-import-img" style="width:100%;height:auto;display:block">
              <div style="position:absolute;inset:0;pointer-events:none;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(7,1fr)">
                ${Array.from({ length: 70 }, () => `<div style="border:.5px dashed rgba(2,132,199,.45)"></div>`).join('')}
              </div>
            </div>
          </div>
        </div>`;

      document.body.appendChild(overlay);
      const q = s => overlay.querySelector(s);
      const prevCanvas = q('.as-preview');
      const expStatus = q('.as-export-status');
      const impStatus = q('.as-import-status');
      const applyBtn = q('.as-apply');
      const dlAtlasBtn = q('.as-dl-atlas');
      const sliceWrap = q('.as-slice-wrap');
      const impImgEl = q('.as-import-img');
      const inspector = q('.as-inspector');
      const inspRow = q('.as-insp-row');

      const close = () => {
        document.removeEventListener('paste', onPaste);
        overlay.remove();
      };
      q('.as-close').addEventListener('click', close);
      overlay.addEventListener('click', e => { if (e.target === overlay) close(); });

      const tabs = overlay.querySelectorAll('.as-tab');
      const panes = overlay.querySelectorAll('.as-pane');
      const setTab = name => {
        tabs.forEach(t => {
          const on = t.dataset.t === name;
          t.style.background = on ? '#0f172a' : '#fff';
          t.style.color = on ? '#fff' : '#334155';
          t.style.borderColor = on ? '#0f172a' : '#cbd5e1';
        });
        panes.forEach(p => { p.hidden = p.dataset.p !== name; });
      };
      tabs.forEach(t => t.addEventListener('click', () => setTab(t.dataset.t)));

      let latestCanvas = null;
      const refreshExport = async () => {
        expStatus.textContent = 'Rendering 2000×1400 guide sheet...';
        latestCanvas = await AssetAtlas.renderGuideCanvas({ bg: guideBg, showGuides });
        prevCanvas.width = latestCanvas.width;
        prevCanvas.height = latestCanvas.height;
        prevCanvas.getContext('2d').drawImage(latestCanvas, 0, 0);
        expStatus.textContent = 'Ready: 2000×1400 PNG (10 cols × 7 rows · zero baked text).';
      };
      refreshExport();

      q('.as-bg').addEventListener('change', e => { guideBg = e.target.value; refreshExport(); });
      q('.as-guides').addEventListener('change', e => { showGuides = e.target.checked; refreshExport(); });

      q('.as-copy-png').addEventListener('click', async () => {
        if (!latestCanvas) return;
        try {
          const blob = await new Promise(res => latestCanvas.toBlob(res, 'image/png'));
          await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
          expStatus.textContent = '✔ Copied 2000×1400 PNG to clipboard! Paste straight into Gemini.';
        } catch (err) {
          expStatus.textContent = 'Clipboard image blocked in this browser — use Download PNG instead.';
        }
      });

      q('.as-dl-png').addEventListener('click', () => {
        if (!latestCanvas) return;
        const a = document.createElement('a');
        a.download = 'GameTheoryStory_AtlasGuide_10x7.png';
        a.href = latestCanvas.toDataURL('image/png');
        a.click();
        expStatus.textContent = '✔ Downloaded GameTheoryStory_AtlasGuide_10x7.png';
      });

      q('.as-copy-prompt').addEventListener('click', async () => {
        const bgNames = { '#ffffff': 'pure solid white (#FFFFFF)', '#ff00ff': 'pure solid magenta (#FF00FF)', '#00ff00': 'pure solid chroma green (#00FF00)', '#0f172a': 'pure solid dark slate (#0F172A)' };
        const txt = AssetAtlas.geminiPrompt(bgNames[guideBg] || guideBg);
        try { await navigator.clipboard.writeText(txt); expStatus.textContent = '✔ Copied precision Gemini prompt to clipboard!'; }
        catch (_) { expStatus.textContent = 'Could not copy prompt.'; }
      });

      const previewSlice = () => {
        if (!uploadedImg) return;
        const tmp = new AssetAtlas();
        tmp.sliceImage(uploadedImg, { autoCenter, insetPct });
        const items = [
          ...AssetAtlas.MOODS.map(m => ({ label: m, src: tmp.char(1, m), round: true })),
          { label: 'Bucket', src: tmp.prop('bucket') },
          { label: 'Locked', src: tmp.prop('lock_closed') },
          { label: 'Open', src: tmp.prop('lock_open') },
          { label: '$1', src: tmp.prop('coin_1') }
        ];
        inspRow.innerHTML = items.map(it => `
          <div style="text-align:center;width:54px">
            <div style="width:48px;height:48px;margin:0 auto;border-radius:${it.round ? '50%' : '10px'};border:2px solid #cbd5e1;background:#fff;overflow:hidden;display:flex;align-items:center;justify-content:center">
              <img src="${it.src}" style="width:100%;height:100%;object-fit:contain">
            </div>
            <div style="font-size:9.5px;font-weight:700;color:#64748b;margin-top:2px">${it.label}</div>
          </div>`).join('');
        inspector.hidden = false;
      };

      const acceptBlob = blob => {
        const reader = new FileReader();
        reader.onload = () => {
          uploadedUrl = reader.result;
          const im = new Image();
          im.onload = () => {
            uploadedImg = im;
            impImgEl.src = uploadedUrl;
            sliceWrap.hidden = false;
            dlAtlasBtn.hidden = false;
            applyBtn.disabled = false;
            applyBtn.style.opacity = '1';
            impStatus.textContent = `Loaded ${im.naturalWidth}×${im.naturalHeight} PNG — inspect sliced samples below, then click Apply!`;
            previewSlice();
            setTab('import');
          };
          im.src = uploadedUrl;
        };
        reader.readAsDataURL(blob);
      };

      const onPaste = e => {
        const items = e.clipboardData && e.clipboardData.items;
        if (!items) return;
        for (const it of items) {
          if (it.type && it.type.startsWith('image/')) {
            e.preventDefault();
            acceptBlob(it.getAsFile());
            return;
          }
        }
      };
      document.addEventListener('paste', onPaste);

      const drop = q('.as-drop');
      const fileInput = q('.as-file');
      drop.addEventListener('click', () => fileInput.click());
      drop.addEventListener('dragover', e => { e.preventDefault(); drop.style.borderColor = '#0284c7'; });
      drop.addEventListener('dragleave', () => { drop.style.borderColor = '#94a3b8'; });
      drop.addEventListener('drop', e => {
        e.preventDefault(); drop.style.borderColor = '#94a3b8';
        const f = e.dataTransfer.files && e.dataTransfer.files[0];
        if (f) acceptBlob(f);
      });
      fileInput.addEventListener('change', () => { if (fileInput.files[0]) acceptBlob(fileInput.files[0]); });

      q('.as-autocenter').addEventListener('change', e => { autoCenter = e.target.checked; previewSlice(); });
      q('.as-inset').addEventListener('input', e => { insetPct = +e.target.value; q('.as-inset-v').textContent = insetPct + '%'; previewSlice(); });
      dlAtlasBtn.addEventListener('click', () => {
        if (!uploadedUrl) return;
        const a = document.createElement('a');
        a.download = 'atlas.png';
        a.href = uploadedUrl;
        a.click();
      });

      if (uploadedUrl) {
        const im = new Image();
        im.onload = () => {
          uploadedImg = im; impImgEl.src = uploadedUrl; sliceWrap.hidden = false;
          dlAtlasBtn.hidden = false;
          applyBtn.disabled = false; applyBtn.style.opacity = '1';
          impStatus.textContent = `Current atlas active (${im.naturalWidth}×${im.naturalHeight}).`;
          previewSlice();
        };
        im.src = uploadedUrl;
      }

      applyBtn.addEventListener('click', async () => {
        if (!uploadedImg) return;
        atlas.sliceImage(uploadedImg, { autoCenter, insetPct });
        atlas.sourceDataUrl = uploadedUrl;
        await AssetAtlas.saveCached(uploadedUrl, { autoCenter, insetPct });
        if (onApply) onApply(atlas);
        close();
      });

      q('.as-reset').addEventListener('click', async () => {
        atlas.clear();
        await AssetAtlas.clearCached();
        if (onReset) onReset();
        close();
      });
    }
}

globalThis.AssetAtlas = AssetAtlas;
if (typeof module !== 'undefined' && module.exports) module.exports = AssetAtlas;