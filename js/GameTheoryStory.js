/*
 * ===================== DESIGN DECISIONS =====================
 * FORMAT   Scripted timeline of steps with deterministic goTo(n) rebuilding.
 * RECORD   • Focus Mode (F): hides chrome for pristine screen capture.
 *          • Presenter Prompter (P): floating teleprompter window with casual
 *            spoken riffs, stage direction cues, and retake controls.
 *          • Retake / Replay (R): instant step re-animation for voiceover takes.
 *          • Click-to-advance on stage for seamless wireless clicker/mouse recording.
 * KEYSTROKES Documented in-app via "⌨ Keys" button and the '?' / 'H' hotkey modal.
 * SANDBOX  Clicking avatars during dilemma/equilibrium steps lets users test defection
 *          live, watching payouts and the Nash stability test react in real time.
 * BRIDGE   Act 4 explicitly formalizes Mechanism Design (Reverse Game Theory),
 *          how voting/legislation is an Assurance Contract, and why post-labor
 *          coordination of automated abundance requires game-theoretic stability.
 * ============================================================
 */
class GameTheoryStory {
  static NAMES = ['Ana','Ben','Cora','Dev','Eli','Fay','Gus','Hana','Ivo','Jo'];
  static PATIENCE = [6,0,4,2,1,5,0,3,2,3];
  static SKIN = ['#f1c27d','#c68642','#8d5524','#e0ac69','#ffdbac','#a1665e','#f1c27d','#c68642','#e0ac69','#8d5524'];
  static SHIRT = ['#4a6fa5','#b5485d','#5b8c5a','#8e6bbf','#c9803c','#3d8b99','#7a5c58','#a35d8f','#5a7d3a','#c25b3a'];
  static COLORS = { grey:'#9aa5b1', green:'#2e9e5b', orange:'#f08a24', gold:'#d4a017', refunded:'#5b8def' };
  static ACTS = ['Setup','The Dilemma','Equilibrium','The Rule','The Post-Labor Lesson'];
  static WHO = { narrator:'Narrator', crane:'Mr. Crane', barnaby:'Barnaby Quill' };
  static WPM = 150;
  static NASH = {
    give: { name:'Everyone gives', pay:'+$4.00 each', test:'Switch to keeping, alone: +$0.50 gain', ok:false, badge:'HILLTOP (Unstable)' },
    keep: { name:'Nobody gives',   pay:'$0 each',     test:'Switch to giving, alone: −$0.50 loss', ok:true, badge:'NASH VALLEY (Stable)' },
    sign: { name:'Everyone signs', pay:'+$3.75 each', test:'Switch to refusing, alone: −$3.75 loss', ok:true, badge:'RULE EQUILIBRIUM (Stable)' }
  };
  static ART = { crane:'', barnaby:'', narrator:'', stage:'' };
  static PROMPTS = {
    style: 'Modern flat vector illustration, clean lines, friendly infographic style, soft pastel palette, minimalist tech aesthetic.',
    crane: 'A wealthy, curious eccentric gentleman in a tailored plum coat, top hat, monocle, sophisticated demeanor.',
    barnaby: 'An energetic traveling contract broker with a fedora, bowtie, pocket watch, holding a leather ledger and briefcase.',
    narrator: 'A vintage studio microphone icon or a modern broadcast narrator silhouette on a neutral slate backdrop.',
    stage: 'A quiet, modern open plaza with soft geometric tiling, warm ambient light, clean minimalist background.'
  };
  static FACES = {
    narrator: '<svg viewBox="0 0 72 72"><rect width="72" height="72" fill="#334155"/><rect x="29" y="14" width="14" height="26" rx="7" fill="#e2e8f0"/><path d="M22 34 Q22 50 36 50 Q50 50 50 34" fill="none" stroke="#e2e8f0" stroke-width="3"/><rect x="34" y="50" width="4" height="10" fill="#e2e8f0"/><rect x="26" y="60" width="20" height="4" rx="2" fill="#e2e8f0"/></svg>',
    crane: '<svg viewBox="0 0 72 72"><rect width="72" height="72" fill="#3b4a63"/><rect x="22" y="56" width="28" height="16" fill="#6b2d5c"/><circle cx="36" cy="40" r="16" fill="#f1c27d"/><rect x="25" y="12" width="22" height="18" rx="2" fill="#111"/><rect x="18" y="29" width="36" height="4" rx="2" fill="#111"/><circle cx="43" cy="38" r="5" fill="none" stroke="#d4a017" stroke-width="1.5"/><circle cx="30" cy="38" r="1.6" fill="#222"/><circle cx="43" cy="38" r="1.6" fill="#222"/><path d="M30 48 Q37 52 43 47" stroke="#7a3b2e" fill="none" stroke-width="1.6"/></svg>',
    barnaby: '<svg viewBox="0 0 72 72"><rect width="72" height="72" fill="#7a3b2e"/><rect x="20" y="56" width="32" height="16" fill="#2f3b52"/><circle cx="36" cy="40" r="16" fill="#e0ac69"/><path d="M20 32 Q36 6 52 32 Z" fill="#222"/><rect x="16" y="30" width="40" height="4" rx="2" fill="#222"/><circle cx="30" cy="39" r="1.7" fill="#222"/><circle cx="42" cy="39" r="1.7" fill="#222"/><path d="M28 46 Q36 55 44 46" stroke="#5a2a20" fill="#fff" stroke-width="1.6"/><path d="M30 44 Q36 42 42 44" stroke="#222" fill="none" stroke-width="2"/><path d="M36 56 L28 52 L28 60 Z M36 56 L44 52 L44 60 Z" fill="#c0392b"/></svg>'
  };

  static fmt(sec) {
    sec = Math.max(0, Math.round(sec));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  }

  async run(env) {
      if (!env || !env.container) throw new Error('[GameTheoryStory] run() requires env.container.');
      this.env = env;
      this.root = env.container;
      if (env.art) Object.assign(GameTheoryStory.ART, env.art);

      const ensureScript = (globalName, src) => {
        if (typeof globalThis[globalName] !== 'undefined') return Promise.resolve();
        return new Promise(resolve => {
          const sc = document.createElement('script');
          sc.src = src;
          sc.onload = resolve;
          sc.onerror = resolve;
          document.head.appendChild(sc);
        });
      };
      await ensureScript('StoryArt', 'js/StoryArt.js');
      await ensureScript('AssetAtlas', 'js/AssetAtlas.js');

      GameTheoryStory.ACTS = ['1. The Offer', '2. The Trap', '3. The Valley', '4. The Lockbox', '5. The Rule'];
      GameTheoryStory.NASH = {
        give: { name: 'Everyone gives', pay: '+$4.00 each', test: 'Switch to keeping alone → +$0.50 gain', ok: false, badge: 'HILLTOP (Unstable)' },
        keep: { name: 'Nobody gives',   pay: '$0.00 each',  test: 'Switch to giving alone → −$0.50 loss', ok: true,  badge: 'NASH VALLEY (Trapped)' },
        sign: { name: 'Everyone signs', pay: '+$3.75 each', test: 'Switch to refusing alone → −$3.75 loss', ok: true, badge: 'NEW VALLEY (Stable)' }
      };

      let m = env.mode;
      try { if (!m) m = new URLSearchParams(location.search).get('mode'); } catch (_) {}
      this.mode = m === 'short' ? 'short' : 'full';
      this.idx = 0; this.playing = false; this.speed = 1; this.k = 4; this.timer = null;
      this.focus = false; this.caps = true; this._lastPanel = null;
      this._sandboxOverrides = {};
      this._presenterDialog = null;
      this.atlas = typeof AssetAtlas !== 'undefined' ? new AssetAtlas() : null;

      const N = GameTheoryStory.NAMES;
      this.pos = N.map((_, i) => {
        const a = (-90 + i * 36) * Math.PI / 180;
        return { x: 320 + 236 * Math.cos(a), y: 242 + 172 * Math.sin(a) };
      });

      this._css();
      this._build();
      this._buildAll();
      this._setSteps(this.mode);
      this._labelModes();
      this._buildScript();
      this._bind();
      this._syncModeButtons();
      this.goTo(0);

      this._tryAutoloadAtlas(env.atlasUrl);
    }
  destroy() {
    clearTimeout(this.timer);
    if (this._key) document.removeEventListener('keydown', this._key);
    if (this._presenterDialog && typeof this._presenterDialog.close === 'function') {
      this._presenterDialog.close();
    }
    if (this.root) { this.root.innerHTML = ''; this.root.classList.remove('gts-root', 'gts-focus', 'gts-nocap'); }
  }

  _css() {
      const css = `
      .gts-root{font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#1f2937;padding:16px;max-width:1180px;margin:0 auto;box-sizing:border-box;background:#f1f5f9;min-height:100vh}
      .gts-root *{box-sizing:border-box}
      .gts-root button:focus-visible,.gts-root select:focus-visible,.gts-root input:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
      .gts-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}
      .gts-title{font-size:22px;font-weight:800;letter-spacing:-.02em;color:#0f172a}
      .gts-sub{font-size:13px;color:#64748b;margin-top:2px}
      .gts-tr{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
      .gts-mode{display:flex;border:1px solid #1e293b;border-radius:999px;overflow:hidden}
      .gts-mode button{border:0;background:#fff;padding:5px 13px;font-size:12px;font-weight:700;cursor:pointer;color:#1e293b}
      .gts-mode button.on{background:#1e293b;color:#fff}
      .gts-acts{display:flex;gap:5px;flex-wrap:wrap}
      .gts-acts button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:600;cursor:pointer;color:#475569;transition:all .2s}
      .gts-acts button:hover{border-color:#94a3b8;color:#0f172a}
      .gts-acts button.on{background:#0f172a;color:#fff;border-color:#0f172a}
      .gts-main{display:flex;gap:14px;flex-wrap:wrap;align-items:stretch}
      .gts-stage{flex:1 1 500px;background:#fff;border:1px solid #dbe2ea;border-radius:16px;overflow:hidden;position:relative;box-shadow:0 4px 20px rgba(15,23,42,.06)}
      .gts-prog{position:absolute;top:0;left:0;right:0;height:4px;background:rgba(15,23,42,.06);z-index:5}
      .gts-prog-fill{height:100%;width:0;background:linear-gradient(90deg,#f59e0b,#16a34a);transition:width .35s ease}
      .gts-cameo{position:absolute;top:14px;z-index:4;display:flex;align-items:center;gap:7px;padding:4px 10px 4px 4px;border-radius:999px;background:rgba(255,255,255,.94);border:1px solid #e2e8f0;box-shadow:0 4px 12px rgba(15,23,42,.1);pointer-events:none;opacity:0;transform:translateY(-6px);transition:opacity .35s,transform .35s}
      .gts-cameo.on{opacity:1;transform:none}
      .gts-cameo-crane{left:12px}
      .gts-cameo-barnaby{right:12px}
      .gts-cameo-pic{width:32px;height:32px;border-radius:50%;overflow:hidden;flex:none;border:1.5px solid #cbd5e1}
      .gts-cameo-pic svg{width:100%;height:100%;display:block}
      .gts-cameo b{display:block;font-size:11px;line-height:1.1;color:#0f172a}
      .gts-cameo span{display:block;font-size:9.5px;font-weight:700;color:#d97706}
      .gts-cameo-barnaby span{color:#15803d}
      .gts-svg{width:100%;height:auto;display:block;user-select:none;cursor:pointer}
      .gts-tally{padding:9px 14px;font-weight:600;color:#334155;background:#f8fafc;border-top:1px solid #e5eaf0;font-size:13px;min-height:40px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
      .gts-tally-hint{font-size:11px;color:#64748b;font-weight:500}
      .gts-panel{flex:0 1 380px;min-width:310px;background:#fff;border:1px solid #dbe2ea;border-radius:16px;padding:15px;min-height:300px;box-shadow:0 4px 20px rgba(15,23,42,.06)}
      .gts-in{animation:gtsFade .35s}
      .gts-h{margin:0 0 10px;font-size:16px;color:#0f172a;font-weight:800}
      .gts-h small{font-weight:500;color:#64748b;font-size:11.5px;margin-left:4px}
      .gts-empty{color:#94a3b8;font-size:13px;text-align:center;margin-top:90px}
      .gts-chart{width:100%;height:auto;display:block}
      .gts-range{width:100%;accent-color:#0284c7;cursor:pointer}
      .gts-read{font-size:12.5px;line-height:1.5;margin-top:8px;color:#334155}
      .gts-read .g,.gts-math-pill .g{color:#15803d;font-weight:800}.gts-read .o{color:#d97706;font-weight:700}.gts-read .r{color:#dc2626;font-weight:700}

      /* Visual Flow Cards (Act 1) */
      .gts-flow-cards{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}
      .gts-fcard{display:flex;align-items:center;gap:10px;padding:10px;border-radius:11px;border:1.5px solid #e2e8f0;background:#f8fafc;opacity:.58;transition:all .3s}
      .gts-fcard.on{opacity:1;background:#fff;border-color:#94a3b8;box-shadow:0 2px 8px rgba(15,23,42,.05)}
      .gts-fcard.gold{border-color:#f59e0b;background:#fffbeb}
      .gts-fcard.green{border-color:#22c55e;background:#f0fdf4}
      .gts-fnum{width:38px;height:38px;border-radius:10px;background:#1e293b;color:#fff;font-weight:900;font-size:14px;display:flex;align-items:center;justify-content:center;flex:none}
      .gts-fcard.gold .gts-fnum{background:#d97706}
      .gts-fcard.green .gts-fnum{background:#16a34a}
      .gts-fbody b{display:block;font-size:13.5px;color:#0f172a}
      .gts-fbody span{font-size:12px;color:#64748b}
      .gts-math-pill{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px;font-size:12.5px;color:#334155;text-align:center}

      /* Decision Slider Box */
      .gts-slider-box{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:9px 11px;margin-top:8px}
      .gts-slider-top{display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#475569;margin-bottom:6px}
      .gts-presets{display:flex;gap:4px}
      .gts-presets button{border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:700;cursor:pointer;color:#475569}
      .gts-presets button.on{background:#0284c7;border-color:#0284c7;color:#fff}

      /* Round Duel Cards */
      .gts-duel{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
      .gts-dcard{border-radius:10px;padding:10px;border:1.5px solid #e2e8f0}
      .gts-dcard.good{background:#f0fdf4;border-color:#86efac}
      .gts-dcard.bad{background:#fef2f2;border-color:#fca5a5}
      .gts-dcard.warn{background:#fff7ed;border-color:#fdba74}
      .gts-dlbl{font-size:11px;font-weight:700;text-transform:uppercase;color:#64748b;letter-spacing:.03em}
      .gts-dval{font-size:18px;font-weight:900;margin:2px 0;color:#0f172a}
      .gts-dcard.good .gts-dval{color:#15803d}.gts-dcard.bad .gts-dval{color:#b91c1c}.gts-dcard.warn .gts-dval{color:#c2410c}
      .gts-dsub{font-size:11px;color:#64748b}

      /* Nash Rows */
      .gts-def{background:#eef2ff;border:1px solid #c7d2fe;border-radius:9px;padding:8px 10px;font-size:12.5px;line-height:1.4;margin-bottom:8px;color:#1e1b4b}
      .gts-nr{border:1px solid #e2e8f0;border-left-width:5px;border-radius:9px;padding:7px 10px;margin-bottom:7px;font-size:12.5px;line-height:1.35}
      .gts-nr.ok{border-left-color:#16a34a;background:#f0fdf4}
      .gts-nr.no{border-left-color:#dc2626;background:#fef2f2}
      .gts-nr.foc{box-shadow:0 0 0 2px rgba(15,23,42,.18)}
      .gts-nt{display:flex;justify-content:space-between;gap:8px}
      .gts-nt span{color:#64748b;font-weight:600}
      .gts-ns{color:#334155;margin:2px 0;font-size:12px}
      .gts-nb{font-weight:800;font-size:11px;letter-spacing:.02em}
      .gts-nr.ok .gts-nb{color:#15803d}.gts-nr.no .gts-nb{color:#b91c1c}

      /* Visual 2x2 Payoff Grid */
      .gts-mgrid{display:grid;grid-template-columns:64px 1fr 1fr;gap:7px;align-items:stretch}
      .gts-mh{font-size:11px;font-weight:800;color:#475569;text-align:center;padding:4px 2px}
      .gts-mr{font-size:11.5px;font-weight:800;color:#334155;display:flex;align-items:center;justify-content:flex-end;padding-right:4px}
      .gts-mc{border-radius:11px;padding:12px 8px;text-align:center;border:1.5px solid #e2e8f0;background:#f8fafc;transition:transform .25s}
      .gts-mc b{display:block;font-size:18px;font-weight:900;margin-bottom:2px}
      .gts-mc span{font-size:11px;color:#64748b;font-weight:600}
      .gts-mc.win{background:#dcfce7;border-color:#22c55e;color:#14532d}
      .gts-mc.win span{color:#15803d}
      .gts-mc.safe{background:#eff6ff;border-color:#93c5fd;color:#1e3a8a}
      .gts-mc.lose{background:#fee2e2;border-color:#f87171;color:#991b1b}
      .gts-mc.muted{background:#f1f5f9;color:#64748b}
      .gts-mc.hl{box-shadow:0 0 0 2.5px #f59e0b;transform:scale(1.03)}

      /* Escrow Progress & Ledger */
      .gts-bar-wrap{margin-bottom:9px}
      .gts-bar-meta{display:flex;justify-content:space-between;font-size:12px;color:#475569;margin-bottom:4px}
      .gts-bar-track{height:10px;border-radius:999px;background:#e2e8f0;overflow:hidden}
      .gts-bar-fill{height:100%;background:linear-gradient(90deg,#f59e0b,#eab308);transition:width .4s}
      .gts-bar-fill.done{background:linear-gradient(90deg,#16a34a,#22c55e)}
      .gts-bar-fill.ref{background:linear-gradient(90deg,#3b82f6,#60a5fa)}
      .gts-led{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:8px 0;font-size:11.5px}
      .gts-led div{border:1px solid #e2e8f0;border-radius:7px;padding:5px 8px;display:flex;justify-content:space-between;gap:4px;background:#f8fafc}
      .gts-led .s{background:#fef9c3;border-color:#eab308}.gts-led .p{background:#dcfce7;border-color:#4ade80}
      .gts-led .r{background:#eff6ff;border-color:#93c5fd}.gts-led .x{background:#fee2e2;border-color:#fca5a5}
      .gts-led b{font-weight:800;color:#0f172a}

      /* Wealth Comparison Bars (Act 5) */
      .gts-wealth-bars{margin-top:8px;display:flex;flex-direction:column;gap:6px}
      .gts-wb-row span{display:block;font-size:11px;font-weight:700;color:#475569;margin-bottom:2px}
      .gts-wb-t{background:#f1f5f9;border-radius:8px;overflow:hidden;height:24px}
      .gts-wb-f{height:100%;display:flex;align-items:center;padding:0 9px;font-size:11.5px;font-weight:800;color:#fff;white-space:nowrap}
      .gts-wb-f.o{background:linear-gradient(90deg,#ea580c,#f97316)}
      .gts-wb-f.g{background:linear-gradient(90deg,#15803d,#22c55e)}

      /* Illustrated Finale Cards */
      .gts-cards{display:flex;flex-direction:column;gap:9px}
      .gts-bcard{display:flex;gap:10px;align-items:flex-start;padding:10px;border-radius:12px;border:1.5px solid #e2e8f0;background:#f8fafc}
      .gts-bcard.accent{background:#fffbeb;border-color:#fcd34d}
      .gts-bicon{flex:none}
      .gts-bcard b{display:block;font-size:13px;color:#0f172a;margin-bottom:2px}
      .gts-bcard p{margin:0;font-size:12px;line-height:1.42;color:#475569}

      /* Caption Bar & Two-Tier Controls */
      .gts-cap{margin-top:14px;display:flex;gap:14px;background:linear-gradient(135deg,#0f172a 0%,#1e293b 100%);color:#f8fafc;border-radius:16px;padding:14px 18px;align-items:center;min-height:92px;box-shadow:0 8px 24px rgba(15,23,42,.18)}
      .gts-portrait{width:70px;height:70px;flex:none;border-radius:50%;overflow:hidden;background:#334155;border:2px solid rgba(255,255,255,.22);box-shadow:0 4px 12px rgba(0,0,0,.28)}
      .gts-portrait svg,.gts-portrait img{width:100%;height:100%;object-fit:cover;display:block}
      .gts-who{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#fbbf24;font-weight:800;margin-bottom:4px}
      .gts-text{font-size:17px;line-height:1.45;animation:gtsFade .35s}
      @keyframes gtsFade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
      @keyframes gtsDash{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}
      @keyframes gtsDashRev{from{stroke-dashoffset:0}to{stroke-dashoffset:24}}
      @keyframes gtsPulse{0%,100%{transform:scale(1);opacity:.85}50%{transform:scale(1.08);opacity:1}}
      .gts-flow-in{animation:gtsDash 1.1s linear infinite}
      .gts-flow-out{animation:gtsDashRev .95s linear infinite}
      .gts-aura-on{animation:gtsPulse 2.2s ease-in-out infinite;transform-origin:320px 238px}

      .gts-ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}
      .gts-ctl button{border:1px solid #cbd5e1;background:#fff;border-radius:10px;padding:8px 14px;font-size:13px;font-weight:700;cursor:pointer;color:#1e293b;display:inline-flex;align-items:center;gap:5px;transition:all .15s}
      .gts-ctl button:hover{background:#f8fafc;border-color:#94a3b8}
      .gts-ctl .gts-btn-play{background:#f8fafc;border-color:#94a3b8}
      .gts-ctl .gts-btn-next{background:#0f172a;color:#fff;border-color:#0f172a}
      .gts-ctl .gts-btn-next:hover{background:#1e293b}
      .gts-scrub{flex:1 1 160px;accent-color:#0f172a;cursor:pointer}
      .gts-count{font-size:12px;font-weight:700;color:#475569;min-width:50px;text-align:right}
      .gts-len{font-size:12px;color:#94a3b8;white-space:nowrap}

      .gts-tools{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;padding-top:8px;border-top:1px solid #e2e8f0}
      .gts-tools-lbl{font-size:11px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:.05em;margin-right:2px}
      .gts-tools button,.gts-tools select{border:1px solid #e2e8f0;background:#fff;border-radius:8px;padding:4px 9px;font-size:11.5px;font-weight:600;color:#475569;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
      .gts-tools button:hover{background:#f8fafc;color:#0f172a;border-color:#cbd5e1}
      .gts-tools .gts-tool-accent{color:#0369a1;background:#f0f9ff;border-color:#bae6fd}
      .gts-tools kbd{background:#f1f5f9;border:1px solid #e2e8f0;border-radius:4px;padding:0 4px;font-size:9.5px;font-family:monospace;color:#64748b}

      .gts-prompts{margin-top:12px;background:#fff;border:1px solid #dbe2ea;border-radius:12px;padding:12px 14px;font-size:12px;line-height:1.5}
      .gts-prompts code{display:block;background:#f1f5f9;border-radius:6px;padding:6px 8px;margin:3px 0 8px;white-space:pre-wrap}
      .gts-script{margin-top:12px;position:relative;max-height:280px;overflow:auto;background:#fff;border:1px solid #dbe2ea;border-radius:12px;padding:0 6px 8px;font-size:13px;line-height:1.5}
      .gts-sbar{position:sticky;top:0;z-index:1;background:#fff;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 8px 6px;border-bottom:1px solid #e5eaf0}
      .gts-sbar span{font-size:12px;color:#64748b;font-weight:600}
      .gts-sbar button{border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:3px 10px;font-size:12px;cursor:pointer}
      .gts-sh{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#64748b;font-weight:700;padding:10px 8px 2px}
      .gts-st{letter-spacing:0;text-transform:none;font-weight:500;color:#94a3b8}
      .gts-sl{padding:6px 8px;border-radius:8px;cursor:pointer}
      .gts-sl:hover{background:#f1f5f9}.gts-sl.on{background:#fef3c7}.gts-sl b{color:#92400e}
      .gts-exit{position:fixed;top:8px;right:8px;z-index:1000;border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 14px;font-size:12px;font-weight:700;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.15)}
      .gts-focus .gts-top,.gts-focus .gts-ctl,.gts-focus .gts-tools,.gts-focus .gts-script,.gts-focus .gts-prompts{display:none!important}
      .gts-nocap .gts-cap{display:none}
      .av{transition:opacity .35s;cursor:pointer}
      .av:hover .ring{stroke-width:5.5px}
      .av:hover .avin{transform:scale(1.08)}
      .avin{transition:transform .38s cubic-bezier(.34,1.56,.64,1)}
      .ring,.ring-glow{transition:stroke .35s,fill .35s,opacity .35s}
      .coin{transition:transform .72s cubic-bezier(.22,1,.36,1),opacity .35s}
      .flow-line{transition:stroke .35s,opacity .35s,stroke-width .35s}
      .gts-svg text{font-family:system-ui,sans-serif}
      .gts-modal-overlay{position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(3px);z-index:9999;display:flex;align-items:center;justify-content:center;padding:16px}
      .gts-modal-box{background:#fff;border-radius:14px;max-width:520px;width:100%;padding:20px;box-shadow:0 20px 40px rgba(0,0,0,0.3);border:1px solid #e2e8f0}
      .gts-modal-box h3{margin:0 0 12px;font-size:18px;display:flex;justify-content:space-between;align-items:center}
      .gts-kgrid{display:grid;grid-template-columns:auto 1fr;gap:8px 14px;align-items:center;font-size:13px;margin-bottom:16px}
      .gts-kgrid kbd{background:#f1f5f9;border:1px solid #cbd5e1;border-radius:4px;padding:3px 8px;font-family:monospace;font-weight:700;color:#1e293b;justify-self:start}
      @media (max-width:640px){
        .gts-root{padding:10px}
        .gts-title{font-size:19px}
        .gts-panel{flex-basis:100%}
        .gts-cameo{display:none}
        .gts-text{font-size:15px}
        .gts-portrait{width:54px;height:54px}
        .gts-cap{padding:10px;gap:10px}
        .gts-ctl button{padding:6px 10px;font-size:12px}
      }
      @media (prefers-reduced-motion:reduce){
        .gts-root *,.gts-exit{animation:none!important;transition:none!important}
      }
      `;
      let s = document.getElementById('gts-styles');
      if (!s) { s = document.createElement('style'); s.id = 'gts-styles'; document.head.appendChild(s); }
      s.textContent = css;
    }

  _build() {
      const A = GameTheoryStory.ACTS;
      const hasArt = typeof StoryArt !== 'undefined';
      const craneSVG = hasArt ? StoryArt.PORTRAITS.crane : GameTheoryStory.FACES.crane;
      const barnSVG = hasArt ? StoryArt.PORTRAITS.barnaby : GameTheoryStory.FACES.barnaby;

      this.root.classList.add('gts-root');
      this.root.innerHTML = `
        <button class="gts-exit" data-c="focus" hidden>🎬 Exit focus mode (F)</button>
        <div class="gts-top">
          <div>
            <div class="gts-title">The Dollar in the Bucket</div>
            <div class="gts-sub">Why Good People Get Trapped — and How Better Rules Set Them Free</div>
          </div>
          <div class="gts-tr">
            <div class="gts-mode" role="group" aria-label="Version">
              <button data-mode="short" aria-pressed="false">Quick</button>
              <button data-mode="full" aria-pressed="false">Full</button>
            </div>
            <div class="gts-acts" role="group" aria-label="Jump to act">
              ${A.map((a, i) => `<button data-act="${i}">${a}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="gts-main">
          <div class="gts-stage" title="Click stage to advance step (→), right click for (←)">
            <div class="gts-prog"><div class="gts-prog-fill"></div></div>
            <div class="gts-cameo gts-cameo-crane" aria-hidden="true">
              <div class="gts-cameo-pic">${craneSVG}</div>
              <div><b>Mr. Crane</b><span>×5 Multiplier</span></div>
            </div>
            <div class="gts-cameo gts-cameo-barnaby" aria-hidden="true">
              <div class="gts-cameo-pic">${barnSVG}</div>
              <div><b>Barnaby Quill</b><span>Escrow Vault</span></div>
            </div>
            ${this._stageSVG()}
            <div class="gts-tally">
              <span class="gts-tally-main"></span>
              <span class="gts-tally-hint"></span>
            </div>
          </div>
          <div class="gts-panel"></div>
        </div>
        <div class="gts-cap">
          <div class="gts-portrait"></div>
          <div aria-live="polite" aria-atomic="true">
            <div class="gts-who"></div>
            <div class="gts-text"></div>
          </div>
        </div>
        <div class="gts-ctl">
          <button data-c="restart" title="Restart (Home)" aria-label="Restart">⏮</button>
          <button data-c="prev" title="Back (← / Right Click)" aria-label="Previous step">◀ Back</button>
          <button data-c="play" class="gts-play gts-btn-play" title="Play / pause (Space)">▶ Play</button>
          <button data-c="next" class="gts-btn-next" title="Forward (→ / Stage Click)" aria-label="Next step">Next ▶</button>
          <input type="range" class="gts-scrub" min="0" max="0" value="0" aria-label="Story position">
          <span class="gts-count"></span>
          <span class="gts-len" title="Estimated read-aloud time at 150 WPM"></span>
        </div>
        <div class="gts-tools">
          <span class="gts-tools-lbl">Tools:</span>
          <select class="gts-speed" aria-label="Playback speed"><option value="0.7">0.7×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2.5">2.5×</option></select>
          <button data-c="atlas" class="gts-atlas-btn gts-tool-accent" title="Export 10×7 SVG sprite guide PNG for Gemini or import sliced transparent atlas">🧩 Asset Library</button>
          <button data-c="replay" title="Replay current step animation (R)">↺ Retake <kbd>R</kbd></button>
          <button data-c="prompter" title="Open floating teleprompter for video recording (P)">🎙 Prompter <kbd>P</kbd></button>
          <button data-c="focus" title="Hide controls for recording (F)">🎬 Focus <kbd>F</kbd></button>
          <button data-c="caps" title="Show / hide captions (C)">💬 Captions <kbd>C</kbd></button>
          <button data-c="script">📜 Script</button>
          <button data-c="keys" title="View keyboard shortcuts (?)">⌨ Keys <kbd>?</kbd></button>
          <button data-c="art">🎨 Prompts</button>
        </div>
        <div class="gts-script" hidden></div>
        <div class="gts-prompts" hidden></div>
        <div class="gts-keys-modal" hidden></div>`;

      const q = s => this.root.querySelector(s);
      this.el = {
        svg: q('.gts-svg'),
        prog: q('.gts-prog-fill'),
        cameoCrane: q('.gts-cameo-crane'),
        cameoCranePic: q('.gts-cameo-crane .gts-cameo-pic'),
        cameoBarnaby: q('.gts-cameo-barnaby'),
        cameoBarnabyPic: q('.gts-cameo-barnaby .gts-cameo-pic'),
        atlasBtn: q('.gts-atlas-btn'),
        tally: q('.gts-tally-main'),
        tallyHint: q('.gts-tally-hint'),
        tallyWrap: q('.gts-tally'),
        panel: q('.gts-panel'),
        portrait: q('.gts-portrait'),
        who: q('.gts-who'),
        text: q('.gts-text'),
        count: q('.gts-count'),
        len: q('.gts-len'),
        scrub: q('.gts-scrub'),
        play: q('.gts-play'),
        speed: q('.gts-speed'),
        prompts: q('.gts-prompts'),
        script: q('.gts-script'),
        exit: q('.gts-exit'),
        keysModal: q('.gts-keys-modal'),
        acts: this.root.querySelectorAll('.gts-acts button'),
        modes: this.root.querySelectorAll('.gts-mode button')
      };

      const svg = this.el.svg;
      this.avEls = GameTheoryStory.NAMES.map((_, i) => {
        const g = svg.querySelector(`.av[data-i="${i}"]`);
        return {
          root: g,
          inner: g.querySelector('.avin'),
          ring: g.querySelector('.ring'),
          ringGlow: g.querySelector('.ring-glow'),
          avBg: g.querySelector('.av-bg'),
          vec: g.querySelector('.av-vec'),
          sprite: g.querySelector('.av-sprite'),
          face: g.querySelector('.av-face'),
          note: g.querySelector('.nt'),
          noteBg: g.querySelector('.nt-bg'),
          lastMood: 'neutral',
          lastSpriteHref: ''
        };
      });
      this.flowEls = GameTheoryStory.NAMES.map((_, i) => svg.querySelector(`.flow-line[data-i="${i}"]`));
      this.coinEls = GameTheoryStory.NAMES.map((_, i) => {
        const g = svg.querySelector(`.coin[data-i="${i}"]`);
        return {
          g,
          vec: g.querySelector('.coin-vec'),
          img: g.querySelector('.coin-img'),
          label: g.querySelector('text'),
          ring: g.querySelector('circle')
        };
      });
      this.s = {
        bucket: svg.querySelector('#gts-bucket-root'),
        bucketVec: svg.querySelector('#gts-bucket'),
        bucketImg: svg.querySelector('#gts-bucket-img'),
        bucketGlow: svg.querySelector('#gts-bucket-glow'),
        lockbox: svg.querySelector('#gts-lockbox-root'),
        lockVec: svg.querySelector('#gts-lockbox'),
        lockImg: svg.querySelector('#gts-lock-img'),
        lockLed: svg.querySelector('#gts-lock-led'),
        shackle: svg.querySelector('#gts-shackle'),
        aura: svg.querySelector('#gts-aura'),
        meterG: svg.querySelector('#gts-meter'),
        meterRects: svg.querySelectorAll('#gts-meter rect'),
        meterTxt: svg.querySelector('#gts-metertxt'),
        pot: svg.querySelector('#gts-pot'),
        burst: svg.querySelector('#gts-burst'),
        bubble: svg.querySelector('#gts-bubble'),
        bg: svg.querySelector('#gts-bg'),
        stabilityBadge: svg.querySelector('#gts-stability')
      };

      if (GameTheoryStory.ART.stage) this.s.bg.setAttribute('href', GameTheoryStory.ART.stage);
      const P = GameTheoryStory.PROMPTS || {};
      this.el.prompts.innerHTML = `<b>Art generation prompts:</b>
        <code>${P.style || 'Default clean vector style'}</code>` + ['crane', 'barnaby', 'narrator', 'stage'].map(k => `<b>${k}</b><code>${P[k] || 'Illustration of ' + k}</code>`).join('');
    }
  _labelModes() {
    const W = GameTheoryStory;
    this.el.modes.forEach(b => {
      const st = this._stats(b.dataset.mode);
      const name = b.dataset.mode === 'short' ? 'Short' : 'Full';
      b.textContent = `${name} · ${st.n}`;
      b.title = `${st.n} steps · about ${W.fmt(st.sec)} read aloud`;
    });
  }

  _buildScript() {
    const W = GameTheoryStory, box = this.el.script;
    box.innerHTML = '';
    this.scriptEls = [];
    const bar = document.createElement('div');
    bar.className = 'gts-sbar';
    const lab = document.createElement('span');
    lab.textContent = `Voiceover · ${this.mode === 'short' ? 'Short' : 'Full'} · ≈ ${W.fmt(this.totalSec)}`;
    const cp = document.createElement('button');
    cp.type = 'button';
    cp.textContent = 'Copy script';
    cp.addEventListener('click', () => this._copy(cp));
    bar.append(lab, cp);
    box.appendChild(bar);
    let last = -1;
    this.steps.forEach((s, i) => {
      if (s.act !== last) {
        last = s.act;
        const h = document.createElement('div');
        h.className = 'gts-sh';
        h.textContent = `Act ${s.act + 1} · ${W.ACTS[s.act]}`;
        const t = document.createElement('span');
        t.className = 'gts-st';
        t.textContent = ` · starts ≈ ${W.fmt(this.cum[i])}`;
        h.appendChild(t);
        box.appendChild(h);
      }
      const d = document.createElement('div');
      d.className = 'gts-sl';
      const b = document.createElement('b');
      b.textContent = W.WHO[s.who] + ': ';
      d.appendChild(b);
      d.appendChild(document.createTextNode(s.text));
      d.addEventListener('click', () => { this.playing = false; this.goTo(i); });
      box.appendChild(d);
      this.scriptEls.push(d);
    });
  }

  _scriptText() {
    const W = GameTheoryStory;
    let out = `THE DOLLAR IN THE BUCKET (${this.mode} version, about ${W.fmt(this.totalSec)} read aloud)\n`;
    let last = -1;
    this.steps.forEach(s => {
      if (s.act !== last) { last = s.act; out += `\n== ACT ${s.act + 1}: ${W.ACTS[s.act].toUpperCase()} ==\n`; }
      out += `${W.WHO[s.who]}: ${s.text}\n\n`;
    });
    return out;
  }

  async _copy(btn) {
    const t = this._scriptText();
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; }
    catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        ok = document.execCommand('copy'); ta.remove();
      } catch (__) {}
    }
    const old = 'Copy script';
    btn.textContent = ok ? 'Copied ✔' : 'Copy failed';
    setTimeout(() => { btn.textContent = old; }, 1600);
  }

  _stageSVG() {
      const N = GameTheoryStory.NAMES;
      const hasArt = typeof StoryArt !== 'undefined';
      let s = `<svg class="gts-svg" viewBox="0 -34 640 542" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ten people around a bucket">
        ${hasArt ? StoryArt.stageDefsSVG() : ''}
        <rect y="-34" width="640" height="542" fill="${hasArt ? 'url(#sa-stage-bg)' : '#fbfcfe'}"/>
        <image id="gts-bg" href="" x="0" y="-34" width="640" height="542" preserveAspectRatio="xMidYMid slice" opacity=".25"/>
        <!-- Soft plaza geometry -->
        <ellipse cx="320" cy="242" rx="266" ry="196" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>
        <ellipse cx="320" cy="242" rx="236" ry="172" fill="none" stroke="#cbd5e1" stroke-dasharray="4 7" stroke-width="1.4"/>
        <ellipse cx="320" cy="242" rx="106" ry="74" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.2" opacity="0.8"/>

        <!-- Animated Flow Conduits / Escrow Cables -->
        <g id="gts-flows">
          ${N.map((_, i) => {
            const p = this.pos[i];
            const mx = (p.x + 320) / 2 + (p.y - 242) * 0.08;
            const my = (p.y + 242) / 2 - (p.x - 320) * 0.08;
            return `<path class="flow-line" data-i="${i}" d="M${p.x.toFixed(1)} ${p.y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} 320 242" fill="none" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round" opacity="0"/>`;
          }).join('')}
        </g>

        <!-- Mr. Crane's x5 Multiplier Aura -->
        <g id="gts-aura" style="opacity:0;transition:opacity .45s">
          <circle cx="320" cy="242" r="88" fill="${hasArt ? 'url(#sa-aura-gold)' : '#fde68a'}"/>
          <circle cx="320" cy="242" r="64" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/>
        </g>

        <!-- Stability Banner -->
        <g id="gts-stability" style="opacity:0;transition:opacity .35s" transform="translate(320, -4)">
          <rect x="-148" y="-15" width="296" height="28" rx="14" fill="#1e293b" opacity=".95"/>
          <text y="3.5" text-anchor="middle" font-size="11" font-weight="800" fill="#f8fafc" letter-spacing=".05em"></text>
        </g>

        <!-- Centerpiece Props (SVG vector + optional 3D Atlas Sprite) -->
        <g id="gts-bucket-root" style="transition:opacity .45s">
          ${hasArt ? StoryArt.bucketSVG() : `<g id="gts-bucket"><path d="M284 208 L356 208 L346 272 L294 272 Z" fill="#c9a26b" stroke="#7a5a2a" stroke-width="3"/></g>`}
          <image id="gts-bucket-img" x="263" y="178" width="114" height="114" preserveAspectRatio="xMidYMid meet" filter="${hasArt ? 'url(#sa-shadow)' : ''}" style="display:none"/>
        </g>
        <g id="gts-lockbox-root" style="opacity:0;transition:opacity .45s">
          ${hasArt ? StoryArt.lockboxSVG().replace('style="opacity:0;transition:opacity .5s"', '') : `<g id="gts-lockbox"><g id="gts-shackle"></g><rect x="280" y="212" width="80" height="60" rx="8" fill="#3b4a63"/></g>`}
          <image id="gts-lock-img" x="263" y="176" width="114" height="114" preserveAspectRatio="xMidYMid meet" filter="${hasArt ? 'url(#sa-shadow)' : ''}" style="display:none"/>
        </g>

        <!-- Pot Counter & Escrow Meter -->
        <text id="gts-pot" x="320" y="302" text-anchor="middle" font-size="14" font-weight="800" fill="#78350f"></text>
        <g id="gts-meter" style="opacity:0;transition:opacity .4s">
          ${Array.from({ length: 10 }, (_, i) => `<rect x="${245 + i * 15}" y="310" width="12" height="10" rx="3" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.8"/>`).join('')}
          <text id="gts-metertxt" x="320" y="336" text-anchor="middle" font-size="11" font-weight="700" fill="#475569"></text>
        </g>`;

      N.forEach((n, i) => {
        const p = this.pos[i];
        s += `<g class="av" data-i="${i}" transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)})">
          <g class="avin">
            ${hasArt ? StoryArt.avatarPartsSVG(i) : `<circle class="ring" r="29" fill="#fff" stroke="#9aa5b1" stroke-width="4"/><g class="av-vec"><g class="av-face"></g></g><image class="av-sprite" x="-28" y="-28" width="56" height="56" style="display:none"/>`}
          </g>
          <text y="45" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">${n}</text>
          <g class="nt-wrap">
            <rect class="nt-bg" x="-34" y="50" width="68" height="18" rx="9" fill="#f1f5f9" opacity="0"/>
            <text class="nt" y="62.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569"></text>
          </g>
        </g>`;
      });

      N.forEach((_, i) => {
        s += `<g class="coin" data-i="${i}" style="transform:translate(${this.pos[i].x}px,${this.pos[i].y}px)">
          <g class="coin-vec">
            <circle r="10.5" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
            <circle r="7.5" fill="none" stroke="#fef08a" stroke-width="1" opacity="0.85"/>
            <text y="4" text-anchor="middle" font-size="10.5" font-weight="900" fill="#78350f">$</text>
          </g>
          <image class="coin-img" x="-14" y="-14" width="28" height="28" preserveAspectRatio="xMidYMid meet" style="display:none"/>
        </g>`;
      });

      s += `<text id="gts-burst" x="320" y="166" text-anchor="middle" font-size="21" font-weight="900" fill="#d97706" stroke="#ffffff" stroke-width="5" paint-order="stroke" style="opacity:0;transition:opacity .4s"></text>
        <g id="gts-bubble" filter="${hasArt ? 'url(#sa-shadow)' : ''}" style="opacity:0;transition:opacity .3s">
          <rect rx="14" height="32" y="-17" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
          <text y="3.5" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a"></text>
        </g></svg>`;
      return s;
    }
  _bind() {
      this.root.querySelectorAll('button[data-c]').forEach(b => b.addEventListener('click', () => {
        const c = b.dataset.c;
        if (c === 'restart') { this.playing = false; this.goTo(0); }
        else if (c === 'prev') { this.playing = false; this.goTo(this.idx - 1); }
        else if (c === 'next') { this.playing = false; this.goTo(this.idx + 1); }
        else if (c === 'play') this._togglePlay();
        else if (c === 'replay') this.replayStep();
        else if (c === 'atlas') this._openAssetStudio();
        else if (c === 'script') { this.el.script.hidden = !this.el.script.hidden; this._ui(); }
        else if (c === 'caps') this._toggleCaps();
        else if (c === 'focus') this._toggleFocus();
        else if (c === 'prompter') this._togglePresenterPrompter();
        else if (c === 'keys') this._toggleKeysModal();
        else if (c === 'art') this.el.prompts.hidden = !this.el.prompts.hidden;
      }));

      this.el.acts.forEach(b => b.addEventListener('click', () => this._jumpAct(+b.dataset.act)));
      this.el.modes.forEach(b => b.addEventListener('click', () => this._setMode(b.dataset.mode)));
      this.el.scrub.addEventListener('input', () => { this.playing = false; this.goTo(+this.el.scrub.value); });
      this.el.speed.addEventListener('change', () => { this.speed = +this.el.speed.value; this._schedule(); });

      this.el.svg.addEventListener('click', e => {
        const av = e.target.closest('.av');
        if (av) {
          e.stopPropagation();
          const id = +av.dataset.i;
          this._toggleAvatarSandbox(id);
          return;
        }
        this.playing = false;
        this.goTo(this.idx + 1);
      });

      this.el.svg.addEventListener('contextmenu', e => {
        e.preventDefault();
        this.playing = false;
        this.goTo(this.idx - 1);
      });

      this._key = e => {
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        const tag = e.target.tagName;
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
        const k = e.key;
        if (k === 'ArrowRight') { this.playing = false; this.goTo(this.idx + 1); }
        else if (k === 'ArrowLeft') { this.playing = false; this.goTo(this.idx - 1); }
        else if (k === 'Home') { this.playing = false; this.goTo(0); }
        else if (k === 'End') { this.playing = false; this.goTo(this.steps.length - 1); }
        else if (k === ' ' && tag !== 'BUTTON') { e.preventDefault(); this._togglePlay(); }
        else if (k === 'f' || k === 'F') this._toggleFocus();
        else if (k === 'c' || k === 'C') this._toggleCaps();
        else if (k === 'p' || k === 'P') this._togglePresenterPrompter();
        else if (k === 'r' || k === 'R') this.replayStep();
        else if (k === '?' || k === 'h' || k === 'H') this._toggleKeysModal();
        else if (k === 'Escape') {
          if (this._keysOpen) this._toggleKeysModal();
          else if (this.focus) this._toggleFocus();
        }
      };
      document.addEventListener('keydown', this._key);
    }
  replayStep() {
    this._sandboxOverrides = {};
    const cur = this.idx;
    this.idx = Math.max(0, cur - 1);
    this.goTo(cur);
  }

  _toggleAvatarSandbox(i) {
    const act = this.steps[this.idx].act;
    if (act !== 1 && act !== 2 && act !== 3) return;
    const curState = this.world.av[i].coin === 'bucket' ? 'bucket' : 'hand';
    const nextState = curState === 'bucket' ? 'hand' : 'bucket';
    this._sandboxOverrides[i] = nextState;
    this._applySandboxOverrides();
  }

  _applySandboxOverrides() {
      if (!this.world) return;
      const w = this.world;
      const overrides = this._sandboxOverrides;
      const act = this.steps[this.idx].act;

      Object.keys(overrides).forEach(idx => {
        const i = +idx;
        const to = overrides[i];
        if (act === 3) {
          w.av[i].status = to === 'bucket' ? 'gold' : 'orange';
          w.av[i].coin = to;
        } else {
          w.av[i].status = to === 'bucket' ? 'green' : 'orange';
          w.av[i].coin = to;
        }
        w.av[i].mood = null;
      });

      const givers = w.av.filter(a => a.coin === 'bucket').length;
      if (act < 3) {
        w.potText = '$' + givers;
        const pot = givers * 5;
        const share = pot / 10;
        w.burst = givers > 0 ? `×5 = $${pot}` : 'Empty ($0)';
        w.burstColor = givers > 0 ? '#d97706' : '#dc2626';
        w.aura = givers > 0;
        w.tally = `[LIVE SANDBOX] ${givers}/10 give · Pot: $${pot} ($${share.toFixed(2)} each)`;
        w.av.forEach(a => {
          if (a.coin === 'bucket') {
            const net = share - 1;
            a.note = (net >= 0 ? '+$' : '−$') + Math.abs(net).toFixed(2);
            a.nc = net >= 0 ? '#15803d' : '#b91c1c';
            a.mood = net >= 1.5 ? 'happy' : (net < 0 ? 'burned' : 'thinking');
          } else {
            a.note = `+$${share.toFixed(2)}`;
            a.nc = '#c2410c';
            a.mood = givers > 0 ? 'smug' : 'burned';
          }
        });
      } else if (act === 3) {
        const signed = w.av.filter(a => a.status === 'gold').length;
        w.meter = signed;
        w.lock = signed === 10 ? 'unlocked' : 'locked';
        w.aura = signed === 10;
        w.burst = signed === 10 ? '×5 = $50' : '';
        w.av.forEach(a => {
          if (signed === 10) { a.note = '+$3.75'; a.nc = '#15803d'; a.mood = 'happy'; }
          else if (a.status === 'gold') { a.note = 'refunded'; a.nc = '#2563eb'; a.mood = 'relieved'; }
          else { a.note = 'deal off ($0)'; a.nc = '#b91c1c'; a.mood = 'burned'; }
        });
        w.tally = signed === 10
          ? `[LIVE SANDBOX] 10/10 signed! Vault unlocked — everyone nets +$3.75.`
          : `[LIVE SANDBOX] ${signed}/10 signed. Needs all 10 — all dollars refunded.`;
      }
      this.render(w);
    }
  _toggleKeysModal() {
    this._keysOpen = !this._keysOpen;
    const m = this.el.keysModal;
    if (!this._keysOpen) { m.hidden = true; m.innerHTML = ''; return; }
    m.hidden = false;
    m.className = 'gts-modal-overlay';
    m.innerHTML = `
      <div class="gts-modal-box">
        <h3><span>⌨ Keyboard Shortcuts</span><button type="button" class="gts-modal-close" style="border:0;background:none;font-size:20px;cursor:pointer">✕</button></h3>
        <div class="gts-kgrid">
          <kbd>Space</kbd><span>Play / Pause auto-advance</span>
          <kbd>→</kbd> / <kbd>Click Stage</kbd><span>Advance to next step</span>
          <kbd>←</kbd> / <kbd>Right Click</kbd><span>Go back one step</span>
          <kbd>R</kbd><span>Retake / Replay current step animation</span>
          <kbd>P</kbd><span>Toggle Presenter Teleprompter (for recording)</span>
          <kbd>F</kbd><span>Focus mode (clean screen capture)</span>
          <kbd>C</kbd><span>Toggle Captions</span>
          <kbd>Home</kbd> / <kbd>End</kbd><span>Jump to start / finish</span>
          <kbd>?</kbd> / <kbd>H</kbd><span>Show / hide this shortcut sheet</span>
        </div>
        <div style="font-size:12px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:10px">
          💡 Click any avatar during Act 1 or 2 to test game-theoretic defection live.
        </div>
      </div>`;
    m.querySelector('.gts-modal-close').addEventListener('click', () => this._toggleKeysModal());
    m.addEventListener('click', e => { if (e.target === m) this._toggleKeysModal(); });
  }

  _togglePresenterPrompter() {
    if (this._presenterDialog) {
      if (typeof this._presenterDialog.close === 'function') this._presenterDialog.close();
      this._presenterDialog = null;
      return;
    }

    const pane = document.createElement('div');
    pane.className = 'gts-prompter-inner';
    pane.style.cssText = 'font-family:system-ui,sans-serif;color:#1e293b;padding:4px;';

    const updatePrompter = () => {
      const st = this.steps[this.idx];
      const W = GameTheoryStory;
      pane.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;border-bottom:1px solid rgba(0,0,0,0.08);padding-bottom:6px">
          <span style="font-size:11px;font-weight:700;color:#0284c7;text-transform:uppercase;letter-spacing:.06em">Act ${st.act + 1}: ${W.ACTS[st.act]} · Step ${this.idx + 1}/${this.steps.length}</span>
          <span style="font-size:11px;font-weight:600;color:#64748b">${W.fmt(this.cum[this.idx])}</span>
        </div>
        <div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:8px;padding:10px 12px;margin-bottom:10px">
          <div style="font-size:11px;font-weight:800;color:#0369a1;text-transform:uppercase;margin-bottom:4px">🎙 Spoken Riff (Casual Voiceover Delivery):</div>
          <div style="font-size:16px;line-height:1.45;color:#0c4a6e;font-weight:600">${st.riff || st.text}</div>
        </div>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;margin-bottom:10px">
          <div style="font-size:10px;font-weight:700;color:#64748b;text-transform:uppercase;margin-bottom:3px">On-Screen Caption:</div>
          <div style="font-size:13px;line-height:1.4;color:#334155">${st.text}</div>
        </div>
        <div style="display:flex;gap:6px;justify-content:space-between;align-items:center;margin-top:10px;padding-top:6px;border-top:1px solid #e2e8f0">
          <div style="display:flex;gap:4px">
            <button class="gts-p-btn" data-a="prev" style="padding:4px 10px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;cursor:pointer">◀ Back</button>
            <button class="gts-p-btn" data-a="retake" style="padding:4px 10px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;cursor:pointer">↺ Retake (R)</button>
            <button class="gts-p-btn" data-a="next" style="padding:4px 12px;border-radius:6px;border:1px solid #0284c7;background:#0284c7;color:#fff;font-weight:700;cursor:pointer">Next ▶</button>
          </div>
          <button class="gts-p-btn" data-a="focus" style="padding:4px 8px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;font-size:11px;cursor:pointer">🎬 Focus (F)</button>
        </div>`;

      pane.querySelectorAll('button[data-a]').forEach(btn => {
        btn.addEventListener('click', () => {
          const a = btn.dataset.a;
          if (a === 'prev') { this.playing = false; this.goTo(this.idx - 1); }
          else if (a === 'next') { this.playing = false; this.goTo(this.idx + 1); }
          else if (a === 'retake') this.replayStep();
          else if (a === 'focus') this._toggleFocus();
        });
      });
    };

    if (typeof UITools !== 'undefined' && typeof UITools.makeDialog === 'function') {
      this._presenterDialog = UITools.makeDialog({
        title: 'Presenter Prompter (Teleprompter & Recording Companion)',
        content: pane,
        width: '440px',
        height: 'auto',
        position: [window.innerWidth > 900 ? window.innerWidth - 470 : 20, 40],
        allowMaximize: false,
        onClose: () => { this._presenterDialog = null; }
      });
    } else {
      const fallback = document.createElement('div');
      fallback.style.cssText = 'position:fixed;top:20px;right:20px;width:420px;background:#fff;border:2px solid #0284c7;border-radius:12px;padding:12px;box-shadow:0 12px 28px rgba(0,0,0,0.25);z-index:99999;';
      fallback.appendChild(pane);
      document.body.appendChild(fallback);
      this._presenterDialog = { close: () => fallback.remove() };
    }

    this._updatePrompter = updatePrompter;
    updatePrompter();
  }

  _toggleFocus() {
    this.focus = !this.focus;
    this.root.classList.toggle('gts-focus', this.focus);
    this.el.exit.hidden = !this.focus;
  }

  _toggleCaps() {
    this.caps = !this.caps;
    this.root.classList.toggle('gts-nocap', !this.caps);
  }

  _syncModeButtons() {
    this.el.modes.forEach(b => {
      const on = b.dataset.mode === this.mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  _setMode(m) {
    if (m === this.mode) return;
    const src = this.steps[this.idx].src;
    this.playing = false;
    this.mode = m;
    this._setSteps(m);
    this._buildScript();
    this._syncModeButtons();
    let j = 0;
    this.steps.forEach((s, i) => { if (s.src <= src) j = i; });
    this.goTo(j);
  }

  _jumpAct(a) { const i = this.steps.findIndex(s => s.act === a); this.goTo(i < 0 ? 0 : i); }
  _togglePlay() {
    if (!this.playing && this.idx >= this.steps.length - 1) this.idx = 0;
    this.playing = !this.playing; this.goTo(this.idx);
  }

  _world() {
      return {
        av: GameTheoryStory.NAMES.map(() => ({
          status: 'grey', coin: 'hand', spot: false, bubble: '', note: '', nc: '', coinLabel: '$', mood: null
        })),
        box: 'bucket',
        lock: 'open',
        meter: null,
        burst: '',
        burstColor: '',
        tally: '',
        potText: '',
        panel: { type: 'none' },
        who: 'narrator',
        bubble: null,
        stability: null,
        aura: false,
        flowMode: 'auto' // 'auto' | 'payout' | 'split-ben' | 'escrow' | 'refund' | 'none'
      };
    }

  goTo(i) {
      i = Math.max(0, Math.min(this.steps.length - 1, i));
      this.idx = i;
      this._sandboxOverrides = {};
      const w = this._world();
      for (let j = 0; j <= i; j++) {
        w.bubble = null; w.burst = ''; w.burstColor = ''; w.stability = null;
        w.aura = false; w.flowMode = 'auto';
        w.av.forEach(a => { a.spot = false; a.note = ''; a.nc = ''; a.coinLabel = '$'; a.mood = null; });
        w.who = this.steps[j].who;
        this.steps[j].fn(w);
      }
      this.world = w;
      this.render(w);
      this._ui();
      if (this._updatePrompter) this._updatePrompter();
      this._schedule();
    }

  _ui() {
      const W = GameTheoryStory, st = this.steps[this.idx], e = this.el;
      const hasAtlas = this.atlas && this.atlas.ready;
      e.who.textContent = W.WHO[st.who];
      e.text.textContent = st.text;
      e.text.style.animation = 'none'; void e.text.offsetWidth; e.text.style.animation = '';

      const art = W.ART[st.who];
      const atlasPort = hasAtlas ? this.atlas.prop(st.who) : null;
      const portraitSVG = (typeof StoryArt !== 'undefined' && StoryArt.PORTRAITS[st.who]) ? StoryArt.PORTRAITS[st.who] : W.FACES[st.who];
      if (atlasPort) {
        e.portrait.innerHTML = `<img src="${atlasPort}" alt="" style="padding:3px;object-fit:contain;background:radial-gradient(circle,#334155,#0f172a)">`;
      } else {
        e.portrait.innerHTML = art ? `<img src="${art}" alt="">` : portraitSVG;
      }

      e.acts.forEach(b => {
        const on = +b.dataset.act === st.act;
        b.classList.toggle('on', on);
        b.setAttribute('aria-current', on ? 'step' : 'false');
      });

      const pct = this.steps.length > 1 ? (this.idx / (this.steps.length - 1)) * 100 : 100;
      if (e.prog) e.prog.style.width = `${pct.toFixed(1)}%`;

      if (e.cameoCrane) {
        const showCrane = st.who === 'crane' || (st.act === 0 && this.idx > 0);
        e.cameoCrane.classList.toggle('on', showCrane);
      }
      if (e.cameoBarnaby) {
        const showBarn = st.who === 'barnaby' || (this.world && this.world.box === 'lock');
        e.cameoBarnaby.classList.toggle('on', showBarn);
      }
      if (e.tallyHint) {
        e.tallyHint.textContent = (st.act >= 1 && st.act <= 3)
          ? '💡 Click any person to test what happens if they switch'
          : 'Click stage or press → to advance';
      }

      e.count.textContent = `${this.idx + 1} / ${this.steps.length}`;
      e.len.textContent = `≈ ${W.fmt(this.cum[this.idx])} / ${W.fmt(this.totalSec)}`;
      e.scrub.max = this.steps.length - 1; e.scrub.value = this.idx;
      e.play.innerHTML = this.playing ? '⏸ Pause' : (this.idx >= this.steps.length - 1 ? '↺ Replay' : '▶ Play');
      if (this.scriptEls) {
        this.scriptEls.forEach((d, k) => d.classList.toggle('on', k === this.idx));
        if (!e.script.hidden && this.scriptEls[this.idx]) e.script.scrollTop = Math.max(0, this.scriptEls[this.idx].offsetTop - 90);
      }
    }
  _schedule() {
    clearTimeout(this.timer);
    if (!this.playing) return;
    if (this.idx >= this.steps.length - 1) { this.playing = false; this._ui(); return; }
    const t = (2000 + this.steps[this.idx].text.length * 62) / this.speed;
    this.timer = setTimeout(() => this.goTo(this.idx + 1), t);
  }

  _coinPos(i, state) {
      const p = this.pos[i];
      if (state === 'bucket') {
        return { x: 320 + ((i % 5) - 2) * 12, y: 230 + Math.floor(i / 5) * 13 };
      }
      // Keep hand coins cleanly beside upper shoulder — never over avatar labels or escrow meter text
      if (i === 0) return { x: p.x + 38, y: p.y - 10 }; // Ana (top center)
      if (i === 5) return { x: p.x + 38, y: p.y - 12 }; // Fay (bottom center)
      const side = p.x > 320 ? -1 : 1; // tuck gently inward on upper shoulder
      return { x: p.x + side * 38, y: p.y - 14 };
    }

  render(w) {
      const C = GameTheoryStory.COLORS;
      const anySpot = w.av.some(a => a.spot);
      const hasArt = typeof StoryArt !== 'undefined';
      const hasAtlas = this.atlas && this.atlas.ready;
      const givers = w.av.filter(a => a.coin === 'bucket' || a.status === 'green').length;
      const keepers = w.av.filter(a => a.status === 'orange').length;
      const lock = w.box === 'lock';

      w.av.forEach((a, i) => {
        const e = this.avEls[i];
        const stroke = C[a.status] || '#94a3b8';
        e.ring.setAttribute('stroke', stroke);
        if (e.ringGlow) {
          e.ringGlow.setAttribute('stroke', a.spot ? '#f59e0b' : (a.status === 'grey' ? 'transparent' : stroke));
          e.ringGlow.setAttribute('opacity', a.spot ? '0.65' : (a.status === 'grey' ? '0' : '0.28'));
        }
        if (e.avBg) {
          const bgTint = { grey: '#f8fafc', green: '#ecfdf5', orange: '#fff7ed', gold: '#fefce8', refunded: '#eff6ff' }[a.status] || '#f8fafc';
          e.avBg.setAttribute('fill', bgTint);
        }

        let mood = a.mood;
        if (!mood) {
          if (a.spot && w.panel && (w.panel.type === 'decision' || w.panel.type === 'matrix')) mood = 'thinking';
          else if (a.status === 'refunded') mood = 'relieved';
          else if (a.status === 'gold') mood = w.lock === 'unlocked' ? 'happy' : 'relieved';
          else if (a.status === 'orange') mood = givers > 0 ? 'smug' : 'burned';
          else if (a.status === 'green') mood = (keepers >= 5 && !lock) ? 'burned' : 'happy';
          else mood = 'neutral';
        }

        if (hasAtlas && e.sprite && e.vec) {
          const href = this.atlas.char(i, mood);
          if (href) {
            e.vec.style.display = 'none';
            e.sprite.style.display = '';
            if (e.lastSpriteHref !== href) {
              e.sprite.setAttribute('href', href);
              e.lastSpriteHref = href;
            }
          }
        } else {
          if (e.vec) e.vec.style.display = '';
          if (e.sprite) e.sprite.style.display = 'none';
          if (hasArt && e.face && e.lastMood !== mood) {
            e.face.innerHTML = StoryArt.faceHTML(i, mood);
            e.lastMood = mood;
          }
        }

        e.inner.style.transform = `scale(${a.spot ? 1.24 : 1})`;
        e.root.style.opacity = anySpot && !a.spot ? 0.42 : 1;

        // Crisp pill note badge
        e.note.textContent = a.note;
        const nc = a.nc || (a.note.startsWith('+') ? '#15803d' : (a.note.startsWith('−') || a.note.startsWith('-') ? '#b91c1c' : (a.status === 'orange' ? '#c2410c' : '#475569')));
        e.note.setAttribute('fill', nc);
        if (e.noteBg) {
          if (a.note) {
            const pw = Math.max(54, a.note.length * 6.4 + 14);
            e.noteBg.setAttribute('width', pw);
            e.noteBg.setAttribute('x', -pw / 2);
            e.noteBg.setAttribute('fill', nc === '#15803d' ? '#dcfce7' : (nc === '#b91c1c' ? '#fee2e2' : (nc === '#c2410c' ? '#ffedd5' : '#e0f2fe')));
            e.noteBg.setAttribute('opacity', '0.95');
          } else {
            e.noteBg.setAttribute('opacity', '0');
          }
        }

        // Coin transform & look (Atlas 3D coin or SVG coin)
        const c = this.coinEls[i], pos = this._coinPos(i, a.coin === 'bucket' ? 'bucket' : 'hand');
        c.g.style.transform = `translate(${pos.x}px,${pos.y}px)`;
        c.g.style.opacity = a.coin === 'gone' ? 0 : 1;
        const coinKey = a.coinLabel === '5' ? 'coin_5' : 'coin_1';
        const coinHref = hasAtlas ? this.atlas.prop(coinKey) : null;
        if (coinHref && c.img && c.vec) {
          c.vec.style.display = 'none';
          c.img.style.display = '';
          c.img.setAttribute('href', coinHref);
        } else {
          if (c.vec) c.vec.style.display = '';
          if (c.img) c.img.style.display = 'none';
          c.label.textContent = a.coinLabel === '5' ? '$5' : a.coinLabel;
          c.ring.setAttribute('fill', a.status === 'refunded' ? '#93c5fd' : (a.coinLabel === '5' ? '#fde047' : '#fbbf24'));
          c.ring.setAttribute('stroke', a.status === 'refunded' ? '#2563eb' : '#b45309');
          c.ring.setAttribute('stroke-dasharray', a.status === 'gold' && a.coin === 'bucket' ? '3 2' : '0');
        }

        // Animated flow conduit / escrow cable
        const fl = this.flowEls[i];
        if (fl) {
          fl.classList.remove('gts-flow-in', 'gts-flow-out');
          let op = 0, col = '#cbd5e1', sw = 2.4, dash = '';
          if (w.flowMode === 'split-ben') {
            if (i === 1) { op = 0.95; col = '#dc2626'; sw = 3.2; dash = '6 4'; fl.classList.add('gts-flow-out'); }
            else { op = 0.65; col = '#0d9488'; sw = 2.2; dash = '5 5'; fl.classList.add('gts-flow-out'); }
          } else if (w.flowMode === 'payout' || (w.burst && w.burst.includes('×5'))) {
            op = 0.72; col = '#f59e0b'; sw = 2.8; dash = '6 5'; fl.classList.add('gts-flow-out');
          } else if (lock) {
            if (a.status === 'gold' || (a.status === 'green' && w.lock === 'unlocked')) {
              op = 0.85; col = w.lock === 'unlocked' ? '#16a34a' : '#eab308'; sw = 3; dash = w.lock === 'unlocked' ? '' : '6 4';
              if (w.lock !== 'unlocked') fl.classList.add('gts-flow-in');
            } else if (a.status === 'refunded') {
              op = 0.8; col = '#3b82f6'; sw = 2.6; dash = '5 4'; fl.classList.add('gts-flow-out');
            } else if (a.status === 'orange') {
              op = 0.7; col = '#ef4444'; sw = 2.2; dash = '2 6';
            }
          } else if (a.coin === 'bucket') {
            op = 0.72; col = '#22c55e'; sw = 2.8; dash = '6 4'; fl.classList.add('gts-flow-in');
          }
          fl.setAttribute('opacity', op);
          fl.setAttribute('stroke', col);
          fl.setAttribute('stroke-width', sw);
          if (dash) fl.setAttribute('stroke-dasharray', dash); else fl.removeAttribute('stroke-dasharray');
        }
      });

      // Center Bucket & Lockbox (Atlas 3D sprite or SVG)
      this.s.bucket.style.opacity = lock ? 0 : 1;
      const bucketHref = hasAtlas ? this.atlas.prop('bucket') : null;
      if (bucketHref && this.s.bucketImg && this.s.bucketVec) {
        this.s.bucketVec.style.display = 'none';
        this.s.bucketImg.style.display = '';
        this.s.bucketImg.setAttribute('href', bucketHref);
      } else {
        if (this.s.bucketVec) this.s.bucketVec.style.display = '';
        if (this.s.bucketImg) this.s.bucketImg.style.display = 'none';
        if (this.s.bucketGlow) this.s.bucketGlow.setAttribute('opacity', (!lock && givers > 0) ? Math.min(0.85, 0.25 + givers * 0.06) : 0);
      }

      this.s.lockbox.style.opacity = lock ? 1 : 0;
      const lockHref = hasAtlas ? this.atlas.prop(w.lock === 'unlocked' ? 'lock_open' : 'lock_closed') : null;
      if (lockHref && this.s.lockImg && this.s.lockVec) {
        this.s.lockVec.style.display = 'none';
        this.s.lockImg.style.display = '';
        this.s.lockImg.setAttribute('href', lockHref);
      } else {
        if (this.s.lockVec) this.s.lockVec.style.display = '';
        if (this.s.lockImg) this.s.lockImg.style.display = 'none';
        if (this.s.shackle) this.s.shackle.style.transform = w.lock === 'unlocked' ? 'translateY(-13px)' : 'translateY(0)';
        if (this.s.lockLed) {
          const anyRef = w.av.some(a => a.status === 'refunded');
          this.s.lockLed.setAttribute('fill', anyRef ? '#3b82f6' : (w.lock === 'unlocked' ? '#22c55e' : '#f59e0b'));
        }
      }

      const showAura = w.aura || (w.burst && w.burst.includes('×5'));
      if (this.s.aura) {
        this.s.aura.style.opacity = showAura ? 1 : 0;
        this.s.aura.classList.toggle('gts-aura-on', !!showAura);
      }

      this.s.meterG.style.opacity = w.meter == null ? 0 : 1;
      this.s.meterRects.forEach((r, i) => {
        const filled = w.meter != null && i < w.meter;
        r.setAttribute('fill', filled ? (w.meter === 10 ? '#16a34a' : '#eab308') : '#e2e8f0');
      });
      this.s.meterTxt.textContent = w.meter == null ? '' : (w.meter === 10 ? '10 / 10 pledged — UNLOCKED ✔' : `Escrow ${w.meter} / 10 · needs all 10`);
      this.s.pot.textContent = w.potText || '';
      this.s.burst.textContent = w.burst;
      this.s.burst.setAttribute('fill', w.burstColor || '#d97706');
      this.s.burst.style.opacity = w.burst ? 1 : 0;

      if (w.stability) {
        this.s.stabilityBadge.style.opacity = 1;
        const t = this.s.stabilityBadge.querySelector('text');
        const r = this.s.stabilityBadge.querySelector('rect');
        t.textContent = w.stability.text;
        r.setAttribute('fill', w.stability.color || (w.stability.ok ? '#15803d' : '#b91c1c'));
      } else {
        this.s.stabilityBadge.style.opacity = 0;
      }

      this._bubble(w.bubble);
      this.el.tally.innerHTML = w.tally || '&nbsp;';
      this.el.svg.setAttribute('aria-label', 'Ten people around a ' + (lock ? 'lockbox' : 'bucket') + (w.tally ? '. ' + w.tally : ''));
      this._panel(w);
    }

  _bubble(b) {
      const g = this.s.bubble;
      if (!b) { g.style.opacity = 0; return; }
      const p = this.pos[b.i], dx = p.x - 320, dy = p.y - 242, len = Math.hypot(dx, dy) || 1;
      const wd = Math.min(270, b.text.length * 6.8 + 26);
      let x = p.x + dx / len * 70, y = p.y + dy / len * 62;
      x = Math.max(wd / 2 + 8, Math.min(640 - wd / 2 - 8, x));
      y = Math.max(-10, Math.min(484, y));
      const r = g.querySelector('rect'); r.setAttribute('width', wd); r.setAttribute('x', -wd / 2);
      g.querySelector('text').textContent = b.text;
      g.setAttribute('transform', `translate(${x},${y})`);
      g.style.opacity = 1;
    }
  /* ---------------------------------------------------------- panels */
  _sg(v) { return (v < 0 ? '−$' : '+$') + Math.abs(v).toFixed(2); }

  _decisionSVG(k) {
    const W = 300, H = 190, L = 34, R = 12, T = 14, B = 30;
    const X = v => L + (v / 9) * (W - L - R), Y = v => T + (1 - (v + 0.5) / 5) * (H - T - B);
    const hold = v => 0.5 * v, give = v => 0.5 * v - 0.5;
    let s = '';
    [0, 1, 2, 3, 4].forEach(v => s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e5e7eb"/><text x="${L - 6}" y="${Y(v) + 3}" text-anchor="end" font-size="9" fill="#64748b">$${v}</text>`);
    for (let v = 0; v <= 9; v++) s += `<text x="${X(v)}" y="${H - 14}" text-anchor="middle" font-size="9" fill="#64748b">${v}</text>`;
    s += `<polyline fill="none" stroke="#d9730d" stroke-width="3" points="${Array.from({ length: 10 }, (_, v) => X(v) + ',' + Y(hold(v))).join(' ')}"/>`;
    s += `<polyline fill="none" stroke="#2e9e5b" stroke-width="3" points="${Array.from({ length: 10 }, (_, v) => X(v) + ',' + Y(give(v))).join(' ')}"/>`;
    s += `<line x1="${X(k)}" x2="${X(k)}" y1="${T}" y2="${H - B}" stroke="#334155" stroke-dasharray="3 3"/>`;
    s += `<circle cx="${X(k)}" cy="${Y(hold(k))}" r="5" fill="#d9730d"/><circle cx="${X(k)}" cy="${Y(give(k))}" r="5" fill="#2e9e5b"/>`;
    s += `<text x="${W - R}" y="${Y(hold(9)) - 6}" text-anchor="end" font-size="10" font-weight="700" fill="#d9730d">keep</text>`;
    s += `<text x="${W - R}" y="${Y(give(9)) + 14}" text-anchor="end" font-size="10" font-weight="700" fill="#2e9e5b">give</text>`;
    return s;
  }

  _lineChart(o) {
      const W = 310, H = o.h || 148, L = 28, R = 14, T = 22, B = 24, n = o.n;
      const X = i => L + (i / (n - 1)) * (W - L - R);
      const Y = v => T + (1 - v / 10) * (H - T - B);
      const gid = 'gts-lg-' + Math.random().toString(36).slice(2, 7);
      let s = `<svg viewBox="0 0 ${W} ${H}" class="gts-chart">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${o.color}" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="${o.color}" stop-opacity="0.02"/>
          </linearGradient>
        </defs>`;
      [0, 5, 10].forEach(v => {
        s += `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e2e8f0" stroke-dasharray="${v === 0 ? '' : '3 3'}"/>
              <text x="${L - 6}" y="${Y(v) + 3}" text-anchor="end" font-size="9.5" font-weight="600" fill="#94a3b8">${v}</text>`;
      });
      for (let i = 0; i < n; i++) {
        s += `<text x="${X(i)}" y="${H - 6}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#94a3b8">R${i + 1}</text>`;
      }
      const pts = o.data.slice(0, o.upTo);
      if (pts.length) {
        const poly = pts.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
        if (pts.length > 1) {
          const area = `${X(0)},${Y(0)} ${poly} ${X(pts.length - 1)},${Y(0)}`;
          s += `<polygon points="${area}" fill="url(#${gid})"/>`;
          s += `<polyline fill="none" stroke="${o.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>`;
        }
        pts.forEach((v, i) => {
          const last = i === pts.length - 1;
          s += `<circle cx="${X(i)}" cy="${Y(v)}" r="${last ? 5.5 : 3.6}" fill="${last ? '#fff' : o.color}" stroke="${o.color}" stroke-width="${last ? 3 : 1.5}"/>`;
        });
      }
      s += `<text x="${L}" y="13" font-size="11" font-weight="800" fill="${o.color}">${o.title}</text></svg>`;
      return s;
    }

  _panel(w) {
      const p = w.panel, el = this.el.panel, sg = v => this._sg(v), N = GameTheoryStory.NAMES;
      const left = this._counts;
      const hasArt = typeof StoryArt !== 'undefined';
      const hasAtlas = this.atlas && this.atlas.ready;
      const changed = this._lastPanel !== p.type;
      this._lastPanel = p.type;

      switch (p.type) {
        case 'rules': {
          const st = p.stage ?? 0;
          el.innerHTML = `<h3 class="gts-h">How the Game Works</h3>
            <div class="gts-flow-cards">
              <div class="gts-fcard ${st >= 0 ? 'on' : ''}">
                <div class="gts-fnum">1</div>
                <div class="gts-fbody"><b>Give or Keep $1</b><span>Each person privately chooses</span></div>
              </div>
              <div class="gts-fcard ${st >= 1 ? 'on gold' : ''}">
                <div class="gts-fnum">×5</div>
                <div class="gts-fbody"><b>Mr. Crane Multiplies</b><span>Every $1 in the bucket becomes $5</span></div>
              </div>
              <div class="gts-fcard ${st >= 2 ? 'on green' : ''}">
                <div class="gts-fnum">÷10</div>
                <div class="gts-fbody"><b>Split Evenly Among All 10</b><span>Givers and keepers get the exact same cut</span></div>
              </div>
            </div>
            <div class="gts-math-pill">
              <span>All 10 give:</span> <b>$10</b> → <b>$50</b> → <b class="g">+$4.00 profit each</b>
            </div>`;
          break;
        }

        case 'decision': {
          el.innerHTML = `<h3 class="gts-h">${p.name}’s Math <small>why the trap works</small></h3>
            <div class="gts-split-host"></div>
            <div class="gts-slider-box">
              <div class="gts-slider-top">
                <span>Other people chipping in:</span>
                <div class="gts-presets">
                  <button type="button" data-k="0">0</button>
                  <button type="button" data-k="4">4</button>
                  <button type="button" data-k="9">All 9</button>
                </div>
              </div>
              <input type="range" class="gts-range" min="0" max="9" value="${this.k}" aria-label="How many of the other nine give">
            </div>`;
          const host = el.querySelector('.gts-split-host');
          const rng = el.querySelector('input');
          const btns = el.querySelectorAll('.gts-presets button');
          const upd = () => {
            const k = this.k;
            rng.value = k;
            btns.forEach(b => b.classList.toggle('on', +b.dataset.k === k));
            host.innerHTML = hasArt
              ? StoryArt.splitDiagramSVG(k)
              : `<svg viewBox="0 0 300 190" class="gts-chart">${this._decisionSVG(k)}</svg>`;
          };
          rng.addEventListener('input', () => { this.k = +rng.value; upd(); });
          btns.forEach(b => b.addEventListener('click', () => { this.k = +b.dataset.k; upd(); }));
          upd();
          break;
        }

        case 'sim': {
          const r = p.upTo, c = left[r - 1];
          const share = (c * 5) / 10;
          const giveNet = share - 1;
          el.innerHTML = `<h3 class="gts-h">Cooperation Collapses <small>Round ${r} of 7</small></h3>` +
            this._lineChart({ n: 7, data: left, upTo: r, color: c === 0 ? '#dc2626' : '#16a34a', title: 'People still giving' }) +
            `<div class="gts-duel">
              <div class="gts-dcard ${giveNet <= 0 ? 'bad' : 'good'}">
                <div class="gts-dlbl">Givers (${c})</div>
                <div class="gts-dval">${c > 0 ? sg(giveNet) : 'None left'}</div>
                <div class="gts-dsub">${c > 0 ? 'Paid $1 · got $' + share.toFixed(2) : 'Everyone quit'}</div>
              </div>
              <div class="gts-dcard warn">
                <div class="gts-dlbl">Free-Riders (${10 - c})</div>
                <div class="gts-dval">${c > 0 ? sg(share) + ' ★' : '$0.00'}</div>
                <div class="gts-dsub">${c > 0 ? 'Kept $1 + took $' + share.toFixed(2) : 'Pot is empty'}</div>
              </div>
            </div>`;
          break;
        }

        case 'nash': {
          const NS = GameTheoryStory.NASH;
          const landHTML = (hasArt && p.landscape) ? `<div style="margin-bottom:10px">${StoryArt.landscapeSVG(p.landscape)}</div>` : '';
          const rows = (p.show || []).map(k => {
            const n = NS[k];
            return `<div class="gts-nr ${n.ok ? 'ok' : 'no'} ${k === p.focus ? 'foc' : ''}">
              <div class="gts-nt"><b>${n.name}</b><span>${n.pay}</span></div>
              <div class="gts-ns">${n.test}</div>
              <div class="gts-nb">${n.ok ? '✔ ' + n.badge : '✘ ' + n.badge}</div></div>`;
          }).join('');
          el.innerHTML = `<h3 class="gts-h">Stability Check <small>Hilltop vs. Nash Valley</small></h3>
            ${landHTML}
            ${p.def ? `<div class="gts-def"><b>Nash Equilibrium:</b> Nobody can gain by switching alone. Systems always settle in valleys.</div>` : ''}
            ${rows}`;
          break;
        }

        case 'matrix': {
          const hl = c => (p.hl || []).includes(c) ? 'hl' : '';
          el.innerHTML = `<h3 class="gts-h">${p.name}’s New Choice <small>with the Escrow Lockbox</small></h3>
            <div class="gts-mgrid">
              <div></div>
              <div class="gts-mh">Other 9 sign</div>
              <div class="gts-mh">Anyone balks</div>
              <div class="gts-mr">I Sign</div>
              <div class="gts-mc win ${hl('00')}"><b>+$3.75</b><span>★ Clear Win</span></div>
              <div class="gts-mc safe ${hl('01')}"><b>$0</b><span>Refunded · No risk</span></div>
              <div class="gts-mr">I Refuse</div>
              <div class="gts-mc lose ${hl('10')}"><b>$0</b><span>Kills the deal</span></div>
              <div class="gts-mc muted ${hl('11')}"><b>$0</b><span>Deal off anyway</span></div>
            </div>
            <div class="gts-math-pill" style="margin-top:10px">
              <b>Free-riding is gone.</b> Signing is risk-free and strictly wins.
            </div>`;
          break;
        }

        case 'ledger': {
          const held = w.av.filter(a => a.status === 'gold' || (a.status === 'green' && w.lock === 'unlocked')).length;
          const pct = Math.round((held / 10) * 100);
          const rows = w.av.map((a, i) => {
            let cls = '', tag = '○ waiting';
            if (p.paid) { cls = 'p'; tag = '✔ +$3.75'; }
            else if (a.status === 'gold') { cls = 's'; tag = '🔒 held'; }
            else if (a.status === 'refunded') { cls = 'r'; tag = '↩ refunded'; }
            else if (a.status === 'orange') { cls = 'x'; tag = '✘ refused'; }
            return `<div class="${cls}"><b>${N[i]}</b><span>${tag}</span></div>`;
          }).join('');
          el.innerHTML = `<h3 class="gts-h">Barnaby’s Escrow Vault <small>all-or-nothing rule</small></h3>
            <div class="gts-bar-wrap">
              <div class="gts-bar-meta"><span>Pledged: <b>${p.paid ? 10 : held} / 10</b></span><span>Fee: <b>25¢</b> (only on success)</span></div>
              <div class="gts-bar-track"><div class="gts-bar-fill ${p.paid ? 'done' : (p.refunded ? 'ref' : '')}" style="width:${p.paid ? 100 : pct}%"></div></div>
            </div>
            <div class="gts-led">${rows}</div>
            <div class="gts-read">${p.paid
              ? '<span class="g">✔ 10/10 reached!</span> Vault unlocked → <b>$50 split</b> · Barnaby collects <b>$2.50</b>.'
              : (p.refunded
                ? '<span style="color:#2563eb;font-weight:700">↩ Only 9/10 signed.</span> Every pledged dollar returned automatically.'
                : 'All 10 sign → <b>+$3.75 each</b>. Fewer than 10 → <b>100% refunded</b>.')}</div>`;
          break;
        }

        case 'sbs': {
          const L = this._lineChart({ n: 7, data: left, upTo: 7, color: '#ea580c', title: 'No Rule (Altruism collapses)', h: 112 });
          const Rg = this._lineChart({ n: 7, data: [10, 10, 10, 10, 10, 10, 10], upTo: 7, color: '#16a34a', title: 'With Escrow Rule (Steady 10/10)', h: 112 });
          el.innerHTML = `<h3 class="gts-h">Same People, Different Rules</h3>${L}${Rg}
            <div class="gts-wealth-bars">
              <div class="gts-wb-row"><span>No rule (7 rounds)</span><div class="gts-wb-t"><div class="gts-wb-f o" style="width:37%">$104</div></div></div>
              <div class="gts-wb-row"><span>Lockbox rule</span><div class="gts-wb-t"><div class="gts-wb-f g" style="width:100%">$262.50 + $17.50 fee</div></div></div>
            </div>`;
          break;
        }

        case 'takeaway': {
          const ic = k => {
            const ah = hasAtlas ? this.atlas.prop(k) : null;
            if (ah) return `<img src="${ah}" alt="" style="width:52px;height:52px;object-fit:contain;border-radius:12px">`;
            return hasArt ? StoryArt.bridgeCardSVG(k) : '';
          };
          el.innerHTML = `<h3 class="gts-h">Where This Shows Up Everywhere</h3>
            <div class="gts-cards">
              <div class="gts-bcard">
                <div class="gts-bicon">${ic('voting')}</div>
                <div><b>Voting = An Assurance Contract</b><p>Taxes and laws work like Barnaby’s lockbox: everyone chips in together, eliminating the sucker’s payoff.</p></div>
              </div>
              <div class="gts-bcard">
                <div class="gts-bicon">${ic('commons')}</div>
                <div><b>Shared Abundance & Post-Labor</b><p>Automated commons can’t survive on goodwill alone. Protocols must make cooperation the equilibrium.</p></div>
              </div>
              <div class="gts-bcard accent">
                <div class="gts-bicon">${ic('rule')}</div>
                <div><b>The Golden Rule of Mechanism Design</b><p>Don’t beg people to be saints. Redesign the payoffs so cooperating is the winning move.</p></div>
              </div>
            </div>`;
          break;
        }

        default:
          el.innerHTML = `<div class="gts-empty">Visual breakdowns appear here as the story plays.</div>`;
      }
      if (changed) { el.classList.remove('gts-in'); void el.offsetWidth; el.classList.add('gts-in'); }
    }
  /* ---------------------------------------------------------- the script */
  _stepsFor(mode) {
    return this._all
      .filter(s => !s.only || s.only === mode)
      .map(s => ({ act: s.act, who: s.who, fn: s.fn, src: s.src, riff: s.riff, text: mode === 'short' && s.short ? s.short : s.text }));
  }

  _stats(mode) {
    const st = this._stepsFor(mode);
    const words = st.reduce((n, s) => n + s.text.trim().split(/\s+/).length, 0);
    return { n: st.length, sec: words / GameTheoryStory.WPM * 60 };
  }

  _setSteps(mode) {
    this.steps = this._stepsFor(mode);
    const wpm = GameTheoryStory.WPM;
    let acc = 0;
    this.cum = this.steps.map(s => { const t = acc / wpm * 60; acc += s.text.trim().split(/\s+/).length; return t; });
    this.totalSec = acc / wpm * 60;
  }

  _buildAll() {
      const P = GameTheoryStory.PATIENCE;
      const roundCount = r => P.filter(p => p >= r).length;
      this._counts = [1, 2, 3, 4, 5, 6, 7].map(roundCount);
      const all = this._all = [];
      const add = (act, who, text, fn, o = {}) => all.push({ act, who, text, fn, only: o.only, short: o.short, riff: o.riff, src: all.length });
      const FULL = { only: 'full' };

      const setAll = (w, status, coin, mood) => w.av.forEach(a => { a.status = status; a.coin = coin; if (mood) a.mood = mood; });
      const fresh = w => { setAll(w, 'grey', 'hand', 'neutral'); w.box = 'bucket'; w.lock = 'open'; w.meter = null; w.potText = ''; };
      const lockBox = (w, st) => { w.box = 'lock'; w.lock = st || 'locked'; };
      const notes = (w, t, c) => w.av.forEach(a => { a.note = t; a.nc = c || ''; });
      const sign = (w, ids) => { ids.forEach(i => { w.av[i].status = 'gold'; w.av[i].coin = 'bucket'; w.av[i].mood = 'relieved'; }); w.meter = w.av.filter(a => a.status === 'gold').length; };

      const LOSS = '#b91c1c', TEMPT = '#c2410c', GOOD = '#15803d', BLUE = '#2563eb';
      const ana = 0, ben = 1, gus = 6, jo = 9;

      /* ---- ACT 0: 1. The Offer (3 beats) ---- */
      add(0, 'narrator',
        'Ten strangers. One empty bucket. And Mr. Crane, a billionaire with a simple experiment.',
        w => { fresh(w); w.tally = '10 people · $1 each · Empty bucket'; w.panel = { type: 'rules', stage: 0 }; },
        { riff: 'Ten strangers stand around an empty bucket. Enter Mr. Crane, a billionaire curious to see if they can cooperate.' });

      add(0, 'crane',
        '“Put your dollar in, or keep it. Whatever ends up in the bucket, I multiply by five—and split evenly among all ten of you.”',
        w => { fresh(w); w.aura = true; w.burst = '×5 POT'; w.potText = 'Split ÷ 10'; w.tally = 'Give $1 or keep $1 · Bucket gets ×5 · Split evenly'; w.panel = { type: 'rules', stage: 1 }; },
        { riff: 'Crane’s offer sounds like free money: drop a dollar in, he multiplies the bucket by five, and splits it evenly among all ten—whether you chipped in or not.' });

      add(0, 'narrator',
        'If all ten chip in, $10 turns into $50. Everyone gets $5 back—a clean $4 profit each. Easy win, right?',
        w => {
          setAll(w, 'green', 'bucket', 'happy'); w.box = 'bucket'; w.potText = '$10 → $50';
          w.aura = true; w.flowMode = 'payout'; w.burst = '×5 = $50!';
          notes(w, '+$4.00', GOOD);
          w.tally = 'All 10 give · $10 → $50 · Everyone nets +$4.00';
          w.panel = { type: 'rules', stage: 2 };
        },
        { riff: 'Do the math: ten dollars becomes fifty. Everyone takes home five bucks—four dollars of pure profit. Seems like a total no-brainer.' });

      /* ---- ACT 1: 2. The Trap (5 beats) ---- */
      add(1, 'narrator',
        'Not so fast. Zoom in on Ben. His $1 becomes $5 in the pot—but split ten ways, only 50¢ comes back to him.',
        w => {
          fresh(w); w.av[ben].spot = true; w.av[ben].mood = 'thinking'; w.av[ben].coin = 'bucket'; w.av[ben].status = 'green';
          w.av[ben].note = '−$0.50 net'; w.av[ben].nc = LOSS;
          w.flowMode = 'split-ben'; w.aura = true; w.potText = 'Ben’s $1 → $5';
          w.bubble = { i: ben, text: 'Wait… only 50¢ comes back?!' };
          w.tally = 'Ben’s $1 → $5 pot → $4.50 to others, only 50¢ back to Ben';
          w.panel = { type: 'decision', name: 'Ben' };
        },
        { riff: 'Zoom in on Ben. His dollar becomes five—but split ten ways, four-fifty flows to everyone else and only fifty cents comes back to Ben.' });

      add(1, 'narrator',
        'Drag the slider: no matter how many others give, keeping the dollar pays Ben 50¢ more. And everyone else sees the exact same math.',
        w => {
          fresh(w); w.av[ben].spot = true; w.av[ben].status = 'orange'; w.av[ben].mood = 'smug';
          w.av[ben].note = '+50¢ smarter'; w.av[ben].nc = TEMPT;
          w.bubble = { i: ben, text: 'Keeping ALWAYS pays 50¢ more!' };
          w.tally = 'Keeping beats giving by $0.50, no matter what others do';
          w.panel = { type: 'decision', name: 'Ben' };
        },
        { ...FULL, riff: 'Try the slider. Whether zero others give or all nine do, Ben always earns fifty cents more by keeping his dollar. And everyone else can do that math too.' });

      add(1, 'narrator',
        'Round 1: Eight generous people chip in. Ben and Gus keep theirs—and walk away with the biggest payout.',
        w => {
          fresh(w);
          const r = 1, c = this._counts[r - 1], share = (c * 5) / 10;
          w.av.forEach((a, i) => {
            const g = P[i] >= r;
            a.status = g ? 'green' : 'orange'; a.coin = g ? 'bucket' : 'hand';
            a.mood = g ? 'happy' : 'smug';
            a.note = g ? `+$${(share - 1).toFixed(2)}` : `+$${share.toFixed(2)} ★`;
            a.nc = g ? GOOD : TEMPT;
          });
          w.av[ben].note = '+$4.00 ★'; w.av[gus].note = '+$4.00 ★';
          w.bubble = { i: ben, text: 'Free $4.00!' };
          w.aura = true; w.flowMode = 'payout'; w.potText = '$8 → $40'; w.burst = '×5 = $40';
          w.tally = 'Round 1 · 8 give (+$3 net) · 2 free-ride (+$4 net!)';
          w.panel = { type: 'sim', upTo: 1 };
        },
        { riff: 'Round one: eight kind people chip in. Ben and Gus hold back—and pocket four dollars while the givers only net three.' });

      add(1, 'narrator',
        'Watching free-riders win more every round, the givers feel played and drop out. By Round 5, only two loyal givers are left—breaking even while eight free-ride.',
        w => {
          fresh(w);
          const r = 5, c = this._counts[r - 1], share = (c * 5) / 10;
          w.av.forEach((a, i) => {
            const g = P[i] >= r;
            a.status = g ? 'green' : 'orange'; a.coin = g ? 'bucket' : 'hand';
            a.mood = g ? 'burned' : 'smug';
            a.note = g ? `$${(share - 1).toFixed(2)}` : `+$${share.toFixed(2)}`;
            a.nc = g ? LOSS : TEMPT;
          });
          w.bubble = { i: ana, text: 'Why am I funding them?!' };
          w.potText = '$2 → $10'; w.burst = '×5 = $10';
          w.tally = 'Round 5 · Only 2 left giving ($0 net) · 8 free-riders (+$1)';
          w.panel = { type: 'sim', upTo: 5 };
        },
        { ...FULL, riff: 'Givers realize they’re being played for suckers and quit one by one. By round five, the pool has collapsed.' });

      add(1, 'narrator',
        'Round 7: Nobody gives. Nobody here is evil—they just followed their incentives, and $40 of free wealth vanished.',
        w => {
          fresh(w); setAll(w, 'orange', 'hand', 'burned');
          notes(w, '$0.00', '#64748b');
          w.potText = '$0'; w.burst = 'Empty ($0)'; w.burstColor = LOSS;
          w.tally = 'Round 7 · 0 / 10 give · $40 of profit disappeared';
          w.panel = { type: 'sim', upTo: 7 };
        },
        { short: 'Seven rounds later, nobody gives. Nobody here is evil—they just followed the math, and $40 of free profit vanished.',
          riff: 'By round seven, the bucket is dry. Nobody is evil—everyone just followed the math, and forty dollars of profit evaporated.' });

      /* ---- ACT 2: 3. The Valley (3 beats) ---- */
      add(2, 'narrator',
        'Why couldn’t “everyone gives” survive? Picture a ball balanced on a hilltop: anyone can grab +50¢ by defecting. It always rolls downhill.',
        w => {
          fresh(w); setAll(w, 'green', 'bucket', 'thinking');
          w.potText = '$10'; notes(w, 'keep: +50¢', TEMPT);
          w.stability = { text: '✘ HILLTOP · UNSTABLE (Defection pays +50¢)', ok: false, color: '#b91c1c' };
          w.tally = 'Best for the group—but anyone gains by sneaking out';
          w.panel = { type: 'nash', show: ['give'], focus: 'give', landscape: 'unstable', def: false };
        },
        { riff: '“Everyone gives” is like a marble perched on a hilltop. It looks great, but anyone can nudge it downhill for an extra fifty cents.' });

      add(2, 'narrator',
        'At the bottom sits “nobody gives.” If Ana alone puts in $1, she loses 50¢. Nobody can gain by moving alone—that’s a Nash Equilibrium.',
        w => {
          fresh(w); setAll(w, 'orange', 'hand', 'burned');
          w.av[ana].spot = true; w.av[ana].coin = 'bucket'; w.av[ana].status = 'green'; w.av[ana].mood = 'burned';
          notes(w, 'give: −50¢', LOSS);
          w.bubble = { i: ana, text: 'If I give alone, I lose 50¢!' };
          w.stability = { text: '✔ NASH VALLEY · STABLE (Trapped at $0)', ok: true, color: '#334155' };
          w.tally = 'Nash Equilibrium: nobody can do better by switching alone';
          w.panel = { type: 'nash', show: ['give', 'keep'], focus: 'keep', landscape: 'valley', def: true };
        },
        { riff: 'Down in the valley—nobody gives—if Ana tries to be a hero alone, she loses fifty cents. Nobody can improve alone. That is a Nash Equilibrium.' });

      add(2, 'crane',
        '“Fascinating, isn’t it? Every one of you wants $4, yet you’re locked at zero. Good intentions can’t roll uphill.”',
        w => {
          fresh(w); setAll(w, 'orange', 'hand', 'burned');
          notes(w, 'stuck: $0', '#64748b');
          w.stability = { text: 'TRAPPED IN THE VALLEY · $0 PROFIT', ok: true, color: '#475569' };
          w.tally = 'Groups settle in equilibria—even terrible ones';
          w.panel = { type: 'nash', show: ['give', 'keep'], landscape: 'valley', def: true };
        },
        { ...FULL, riff: 'Crane smiles. Everyone wants four dollars, yet the whole room is trapped at zero. Wishing people were nicer won’t push the marble uphill.' });

      /* ---- ACT 3: 4. The Lockbox (5 beats) ---- */
      add(3, 'barnaby',
        '“Hold on, friends! Put your dollar in my Escrow Lockbox instead. If all ten sign, it unlocks into the bucket. If even one refuses, everyone gets refunded!”',
        w => {
          fresh(w); lockBox(w, 'locked'); w.meter = 0;
          setAll(w, 'grey', 'hand', 'thinking');
          w.tally = 'New rule: All 10 sign → Bucket · Any 1 refuses → Full refund';
          w.panel = { type: 'ledger', intro: true };
        },
        { riff: 'Enter Barnaby Quill with an Assurance Contract: put your dollar into an escrow lockbox. All ten sign, it unlocks. Anyone balks, every dollar goes right back.' });

      add(3, 'narrator',
        'Barnaby takes a 25¢ fee only if the deal works. Look at Ben’s choice now: refusing no longer lets him free-ride—it kills his own $3.75 payout.',
        w => {
          fresh(w); lockBox(w, 'locked'); w.meter = 0;
          w.av[ben].spot = true; w.av[ben].mood = 'thinking';
          w.bubble = { i: ben, text: 'No free-ride left… signing wins!' };
          w.tally = 'Refusing used to free-ride. Now it just destroys your own $3.75.';
          w.panel = { type: 'matrix', name: 'Ben', hl: ['00', '10'] };
        },
        { riff: 'Barnaby charges a quarter only if it succeeds. Suddenly Ben can’t free-ride anymore. If he refuses, he blows up his own $3.75 profit.' });

      add(3, 'narrator',
        'What if nine people pledge and Jo refuses? The lockbox stays shut and all nine dollars zip straight home. Trying costs zero.',
        w => {
          fresh(w); lockBox(w, 'locked'); w.meter = 9; w.flowMode = 'refund';
          w.av.forEach((a, i) => {
            if (i === jo) { a.status = 'orange'; a.coin = 'hand'; a.mood = 'burned'; a.note = 'refused ($0)'; a.nc = LOSS; }
            else { a.status = 'refunded'; a.coin = 'hand'; a.mood = 'relieved'; a.note = 'refunded ✔'; a.nc = BLUE; }
          });
          w.av[jo].spot = true;
          w.bubble = { i: jo, text: 'Wait—nobody lost a cent!' };
          w.tally = '9 of 10 pledged · Deal cancelled · Every dollar refunded safely';
          w.panel = { type: 'ledger', refunded: true };
        },
        { ...FULL, riff: 'Test the failure case: nine pledge and Jo refuses. The lockbox stays shut and all nine dollars bounce straight back. Zero sucker’s payoff.' });

      add(3, 'narrator',
        'With zero risk and $3.75 upside, everyone signs—even Ben and Gus. Ten of ten! The vault clicks open, $50 pours out, and everyone nets $3.75.',
        w => {
          fresh(w); lockBox(w, 'unlocked'); w.meter = 10;
          w.aura = true; w.flowMode = 'payout'; w.burst = '×5 = $50!';
          w.av.forEach(a => { a.status = 'green'; a.coin = 'hand'; a.coinLabel = '5'; a.mood = 'happy'; a.note = '+$3.75'; a.nc = GOOD; });
          w.tally = '10 / 10 signed! Everyone nets +$3.75 · Barnaby earns $2.50';
          w.panel = { type: 'ledger', paid: true };
        },
        { riff: 'With zero downside, all ten sign—even the cynics. Click! The vault unlocks, fifty dollars pays out, and everyone nets $3.75 without anyone becoming a saint.' });

      add(3, 'narrator',
        'Check stability now: backing out alone costs you $3.75. The lockbox reshaped the hilltop into a deep valley—cooperation is now the Nash Equilibrium.',
        w => {
          fresh(w); lockBox(w, 'unlocked'); w.meter = 10;
          setAll(w, 'green', 'hand', 'happy');
          notes(w, 'refuse: −$3.75', LOSS);
          w.stability = { text: '✔ NEW NASH VALLEY · STABLE (+$3.75 each)', ok: true, color: '#15803d' };
          w.tally = 'Nobody can gain by defecting · Cooperation is now self-enforcing';
          w.panel = { type: 'nash', show: ['keep', 'give', 'sign'], focus: 'sign', landscape: 'contract', def: false };
        },
        { riff: 'Run the stability test again: anyone who backs out loses $3.75. Barnaby didn’t change the people—he carved a brand-new valley where cooperating is stable.' });

      /* ---- ACT 4: 5. The Rule (2 beats) ---- */
      add(4, 'narrator',
        'Same ten people. Same selfishness. Without the rule: $104 total profit over 7 rounds. With the lockbox: $262.50—plus $17.50 for Barnaby.',
        w => {
          fresh(w); lockBox(w, 'unlocked'); w.meter = 10;
          setAll(w, 'green', 'hand', 'happy');
          notes(w, '+$26.25', GOOD);
          w.tally = '7 rounds · No rule: $104 vs. Lockbox rule: $262.50 (+152%)';
          w.panel = { type: 'sbs', show: 3 };
        },
        { ...FULL, riff: 'Same ten people, same patience. Raw altruism got $104 total. Adding one tiny escrow rule unlocked $262.50 for the group plus $17.50 for Barnaby.' });

      add(4, 'narrator',
        'That’s how voting, laws, and shared abundance actually work: they’re assurance contracts. Don’t change human nature—change the rules so cooperating wins.',
        w => {
          fresh(w); lockBox(w, 'unlocked'); w.meter = 10; w.aura = true;
          setAll(w, 'green', 'hand', 'happy');
          w.stability = { text: 'DON’T CHANGE THE PEOPLE · CHANGE THE RULES', ok: true, color: '#0f172a' };
          w.tally = 'Mechanism Design: engineer rules where cooperation is the equilibrium';
          w.panel = { type: 'takeaway' };
        },
        { riff: 'Voting is literally Barnaby’s lockbox: we all agree to fund a public good together, or nobody does. Never pray for saints—build rules where cooperating is the winning move.' });
    }

  _openAssetStudio() {
      if (typeof AssetAtlas === 'undefined' || !this.atlas) return;
      AssetAtlas.openStudio({
        atlas: this.atlas,
        onApply: () => this._applyAtlasRefresh(),
        onReset: () => this._applyAtlasRefresh()
      });
    }

  _applyAtlasRefresh() {
      const hasAtlas = this.atlas && this.atlas.ready;
      const hasArt = typeof StoryArt !== 'undefined';
      if (this.el.atlasBtn) {
        this.el.atlasBtn.textContent = hasAtlas ? '🧩 3D Atlas ✔' : '🧩 Asset Library';
      }
      if (this.el.cameoCranePic) {
        const cHref = hasAtlas ? this.atlas.prop('crane') : null;
        this.el.cameoCranePic.innerHTML = cHref
          ? `<img src="${cHref}" alt="" style="width:100%;height:100%;object-fit:contain;background:#eef2ff">`
          : (hasArt ? StoryArt.PORTRAITS.crane : GameTheoryStory.FACES.crane);
      }
      if (this.el.cameoBarnabyPic) {
        const bHref = hasAtlas ? this.atlas.prop('barnaby') : null;
        this.el.cameoBarnabyPic.innerHTML = bHref
          ? `<img src="${bHref}" alt="" style="width:100%;height:100%;object-fit:contain;background:#fef3c7">`
          : (hasArt ? StoryArt.PORTRAITS.barnaby : GameTheoryStory.FACES.barnaby);
      }
      this.avEls.forEach(e => { e.lastSpriteHref = ''; });
      this._lastPanel = null;
      if (this.world) this.render(this.world);
      this._ui();
    }

  async _tryAutoloadAtlas(explicitUrl) {
      if (!this.atlas || typeof AssetAtlas === 'undefined') return;
      try {
        if (explicitUrl) {
          await this.atlas.loadFromUrl(explicitUrl);
          this._applyAtlasRefresh();
          return;
        }
        const cached = await AssetAtlas.loadCached();
        if (cached && cached.dataUrl) {
          await this.atlas.loadFromUrl(cached.dataUrl, cached.opts || {});
          this._applyAtlasRefresh();
          return;
        }
        await this.atlas.loadFromUrl('assets/atlas.png');
        this._applyAtlasRefresh();
      } catch (_) {
        // No pre-saved atlas yet — stay on crisp SVG vector fallback
      }
    }
}

globalThis.GameTheoryStory = GameTheoryStory;
if (typeof module !== 'undefined' && module.exports) module.exports = GameTheoryStory;