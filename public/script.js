/* Kalkulator HPP Sembalun - stylesheet utama */

@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

:root {
  /* Core Palette — Earthy Sembalun */
  --earth-950: #0f1a0d;
  --earth-900: #1b2e17;
  --earth-800: #2a4a22;
  --earth-700: #3a6630;
  --earth-600: #4d8540;
  --earth-500: #62a652;
  --earth-400: #82c070;
  --earth-300: #a8d498;
  --earth-200: #cce8c0;
  --earth-100: #e5f4de;
  --earth-50:  #f2f9ef;

  --gold-600: #b8730a;
  --gold-500: #d4861a;
  --gold-400: #f0a030;
  --gold-300: #f5be65;
  --gold-100: #fdf0d5;
  --gold-50:  #fffbf0;

  --clay-800: #3d1f0a;
  --clay-600: #7a3e18;
  --clay-400: #c46b2d;
  --clay-200: #e8c4a0;
  --clay-100: #f7e8d8;

  --ink-950:  #0a0c08;
  --ink-900:  #141810;
  --ink-800:  #1f2419;
  --ink-700:  #2d3324;
  --ink-500:  #535d45;
  --ink-400:  #6e7a5d;
  --ink-300:  #8a9878;
  --ink-200:  #b0bf9e;
  --ink-100:  #d4ddc8;
  --ink-50:   #edf1e8;

  --white:    #ffffff;
  --red-600:  #c0392b;
  --red-100:  #fde8e6;

  /* Radii */
  --r-sm:  6px;
  --r-md:  10px;
  --r-lg:  16px;
  --r-xl:  22px;
  --r-2xl: 32px;

  /* Shadows */
  --s-xs: 0 1px 2px rgba(15,26,13,0.06);
  --s-sm: 0 2px 8px rgba(15,26,13,0.08);
  --s-md: 0 4px 20px rgba(15,26,13,0.10), 0 1px 4px rgba(15,26,13,0.06);
  --s-lg: 0 12px 40px rgba(15,26,13,0.14), 0 4px 12px rgba(15,26,13,0.08);
  --s-xl: 0 24px 60px rgba(15,26,13,0.18), 0 8px 20px rgba(15,26,13,0.10);

  /* Motion */
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --t-fast: 0.14s;
  --t-base: 0.22s;
  --t-slow: 0.38s;
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { scroll-behavior: smooth; font-size: 15px; }

body {
  font-family: 'Sora', system-ui, sans-serif;
  background: var(--earth-50);
  color: var(--ink-900);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  min-height: 100vh;
}

::selection { background: var(--earth-200); color: var(--earth-900); }

::-webkit-scrollbar { width: 4px; height: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--ink-100); border-radius: 99px; }
::-webkit-scrollbar-thumb:hover { background: var(--ink-200); }


/* HEADER */
.site-header {
  position: sticky; top: 0; z-index: 500;
  background: rgba(242, 249, 239, 0.88);
  backdrop-filter: blur(24px) saturate(180%);
  -webkit-backdrop-filter: blur(24px) saturate(180%);
  border-bottom: 1px solid var(--earth-200);
}

.header-inner {
  max-width: 1040px; margin: 0 auto; padding: 0 28px;
  height: 68px; display: flex; align-items: center; gap: 16px;
}

.logo-link {
  display: flex; align-items: center; gap: 12px;
  text-decoration: none; color: inherit; flex-shrink: 0;
}

.logo-mark {
  width: 44px; height: 44px;
  display: flex; align-items: center; justify-content: center;
  transition: transform var(--t-base) var(--ease-out);
}
.logo-mark img { width: 100%; height: 100%; object-fit: contain; }
.logo-link:hover .logo-mark { transform: scale(1.06); }

.logo-name { font-weight: 800; font-size: 16px; letter-spacing: -0.4px; color: var(--ink-900); line-height: 1.1; }
.logo-sub  { font-size: 11px; color: var(--ink-300); font-weight: 400; letter-spacing: 0.2px; }

.header-spacer { flex: 1; }

.header-nav { display: flex; align-items: center; gap: 4px; }

.nav-item {
  display: flex; align-items: center; gap: 7px;
  font-size: 13px; font-weight: 500; color: var(--ink-400);
  text-decoration: none; padding: 8px 15px; border-radius: var(--r-md);
  transition: all var(--t-fast) var(--ease-in-out); white-space: nowrap;
}
.nav-item:hover { background: var(--earth-100); color: var(--earth-700); }
.nav-item.active {
  background: var(--earth-800); color: white;
  box-shadow: 0 2px 8px rgba(42,74,34,0.3);
}

.nav-pill {
  font-size: 10px; font-weight: 700; letter-spacing: 0.5px;
  background: var(--gold-400); color: var(--clay-800);
  padding: 3px 9px; border-radius: 99px; margin-left: 4px;
}


/* HERO SECTION */
.hero {
  position: relative; overflow: hidden;
  background: var(--earth-900);
  padding: 72px 28px 90px;
}

.hero-bg-pattern {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    radial-gradient(ellipse 80% 60% at 10% 50%, rgba(98,166,82,0.18) 0%, transparent 60%),
    radial-gradient(ellipse 60% 80% at 90% 20%, rgba(240,160,48,0.1) 0%, transparent 50%),
    radial-gradient(ellipse 40% 40% at 50% 90%, rgba(98,166,82,0.08) 0%, transparent 60%);
}

.hero-grid-overlay {
  position: absolute; inset: 0; pointer-events: none; opacity: 0.04;
  background-image:
    linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px);
  background-size: 48px 48px;
}

.hero-wave {
  position: absolute; bottom: -1px; left: 0; right: 0; height: 52px; pointer-events: none;
}
.hero-wave path { fill: var(--earth-50); }

.hero-inner { max-width: 1040px; margin: 0 auto; position: relative; z-index: 1; }

.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.15);
  color: var(--earth-300); font-size: 11px; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
  padding: 7px 16px; border-radius: 99px; margin-bottom: 24px;
}
.hero-eyebrow-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--earth-400); animation: pulse-dot 2s ease-in-out infinite;
}

.hero-title {
  font-size: clamp(36px, 5vw, 56px);
  font-weight: 800; letter-spacing: -1.5px; line-height: 1.08;
  color: white; margin-bottom: 20px;
}
.hero-title em { font-style: normal; color: var(--gold-300); }
.hero-title .hero-title-line2 { display: block; color: var(--earth-300); font-weight: 300; }

.hero-desc {
  font-size: 16px; color: rgba(196,220,180,0.85); max-width: 520px;
  line-height: 1.7; margin-bottom: 36px; font-weight: 300;
}

.hero-features {
  display: flex; gap: 10px; flex-wrap: wrap;
}
.hero-feature {
  display: flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.12);
  color: rgba(255,255,255,0.85); font-size: 13px; font-weight: 500;
  padding: 9px 16px; border-radius: 99px;
  transition: background var(--t-fast);
}
.hero-feature:hover { background: rgba(255,255,255,0.12); }
.hero-feature-icon { font-size: 16px; }


/* LAYOUT */
.main-wrap { max-width: 1040px; margin: 0 auto; padding: 36px 28px 80px; }


/* STEP LABELS */
.step-label {
  display: flex; align-items: center; gap: 12px;
  margin-bottom: 14px; margin-top: 8px;
}
.step-num {
  width: 26px; height: 26px; border-radius: 50%;
  background: var(--earth-800); color: white;
  font-size: 11px; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; letter-spacing: 0;
}
.step-text {
  font-size: 11px; font-weight: 700; letter-spacing: 1px;
  text-transform: uppercase; color: var(--ink-300);
}
.step-line { flex: 1; height: 1px; background: var(--earth-200); }


/* CARDS */
.card {
  background: var(--white); border: 1px solid var(--earth-200);
  border-radius: var(--r-xl); box-shadow: var(--s-sm);
  margin-bottom: 20px; overflow: hidden;
  animation: card-in 0.35s var(--ease-out) both;
}

.card-head {
  display: flex; align-items: center; justify-content: space-between;
  padding: 18px 24px; border-bottom: 1px solid var(--earth-100);
  gap: 12px;
}
.card-head-left { display: flex; align-items: center; gap: 13px; }

.card-icon-wrap {
  width: 40px; height: 40px; border-radius: var(--r-md);
  background: var(--earth-100); border: 1px solid var(--earth-200);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; flex-shrink: 0;
}

.card-title { font-size: 15px; font-weight: 700; letter-spacing: -0.3px; color: var(--ink-900); }
.card-subtitle { font-size: 12px; color: var(--ink-300); margin-top: 2px; font-weight: 400; }

.card-badge {
  font-size: 11px; font-weight: 700; padding: 4px 12px;
  border-radius: 99px; background: var(--earth-100);
  color: var(--earth-700); border: 1px solid var(--earth-200);
}

.card-body { padding: 24px; }
.card-body--sm { padding: 16px 24px; }


/* INGREDIENT TABLE */
.tbl-wrap { overflow-x: auto; -webkit-overflow-scrolling: touch; border-radius: var(--r-md); }

table { width: 100%; border-collapse: collapse; min-width: 560px; }

thead th {
  font-size: 11px; font-weight: 700; letter-spacing: 0.8px; text-transform: uppercase;
  color: var(--ink-300); background: var(--earth-50); padding: 11px 12px;
  border-bottom: 2px solid var(--earth-100); text-align: left;
}
thead th:first-child { border-radius: var(--r-sm) 0 0 0; }
thead th:last-child  { border-radius: 0 var(--r-sm) 0 0; }

tbody tr { transition: background var(--t-fast); border-bottom: 1px solid var(--earth-50); }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: var(--earth-50); }

tbody td { padding: 10px 12px; vertical-align: middle; }

/* column widths */
.col-no   { width: 40px; text-align: center; }
.col-nama { min-width: 160px; }
.col-qty  { width: 80px; }
.col-sat  { width: 110px; }
.col-hrg  { width: 120px; }
.col-tot  { width: 120px; }
.col-del  { width: 44px; }

/* table inputs */
tbody input[type="text"],
tbody input[type="number"] {
  width: 100%; border: 1.5px solid var(--earth-100); border-radius: var(--r-sm);
  padding: 8px 10px; font-family: inherit; font-size: 13px; color: var(--ink-900);
  background: transparent; transition: all var(--t-fast);
  outline: none;
}
tbody input:hover { border-color: var(--earth-300); }
tbody input:focus { border-color: var(--earth-500); background: white; box-shadow: 0 0 0 3px rgba(98,166,82,0.12); }

tbody select {
  width: 100%; border: 1.5px solid var(--earth-100); border-radius: var(--r-sm);
  padding: 8px 8px; font-family: inherit; font-size: 13px; color: var(--ink-700);
  background: transparent; transition: all var(--t-fast); outline: none; cursor: pointer;
}
tbody select:hover { border-color: var(--earth-300); }
tbody select:focus { border-color: var(--earth-500); box-shadow: 0 0 0 3px rgba(98,166,82,0.12); }

.cell-total {
  font-family: 'JetBrains Mono', monospace; font-size: 12px; font-weight: 600;
  color: var(--earth-700); background: var(--earth-50);
  padding: 5px 10px; border-radius: var(--r-sm);
  display: inline-block; border: 1px solid var(--earth-100);
}

.row-num {
  display: inline-flex; width: 22px; height: 22px; border-radius: 50%;
  background: var(--ink-50); align-items: center; justify-content: center;
  font-size: 11px; font-weight: 700; color: var(--ink-300);
}

.btn-del-row {
  width: 30px; height: 30px; border-radius: var(--r-sm);
  border: 1.5px solid var(--earth-100); background: transparent;
  color: var(--ink-300); font-size: 14px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all var(--t-fast); margin: 0 auto;
}
.btn-del-row:hover { border-color: var(--red-600); background: var(--red-100); color: var(--red-600); }

.tbl-footer {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 16px; background: var(--earth-50); border-top: 1px solid var(--earth-100);
  border-radius: 0 0 var(--r-md) var(--r-md);
}
.tbl-total-label { font-size: 12px; font-weight: 600; color: var(--ink-400); }
.tbl-total-val {
  font-family: 'JetBrains Mono', monospace; font-size: 15px; font-weight: 700; color: var(--earth-800);
}


/* BUTTONS */
.btn-add-row {
  display: inline-flex; align-items: center; gap: 8px;
  margin-top: 16px; padding: 10px 18px;
  border: 2px dashed var(--earth-300); border-radius: var(--r-md);
  background: transparent; color: var(--earth-600); font-size: 13px;
  font-weight: 600; font-family: inherit; cursor: pointer;
  transition: all var(--t-base) var(--ease-out);
}
.btn-add-row:hover {
  border-color: var(--earth-500); background: var(--earth-50); color: var(--earth-700);
  transform: translateY(-1px);
}
.btn-add-row:active { transform: translateY(0); }

.btn-row { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; }

.btn-primary {
  display: inline-flex; align-items: center; gap: 9px;
  padding: 14px 28px; border-radius: var(--r-lg);
  background: linear-gradient(145deg, var(--earth-800), var(--earth-600));
  color: white; font-size: 14px; font-weight: 700; font-family: inherit;
  border: none; cursor: pointer; letter-spacing: -0.2px;
  box-shadow: 0 4px 16px rgba(42,74,34,0.35), inset 0 1px 0 rgba(255,255,255,0.12);
  transition: all var(--t-base) var(--ease-out);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(42,74,34,0.4), inset 0 1px 0 rgba(255,255,255,0.15);
}
.btn-primary:active { transform: translateY(0); box-shadow: 0 2px 8px rgba(42,74,34,0.3); }
.btn-primary:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

.btn-save {
  display: none; align-items: center; gap: 9px;
  padding: 14px 24px; border-radius: var(--r-lg);
  background: var(--white); color: var(--earth-700); font-size: 14px;
  font-weight: 700; font-family: inherit;
  border: 2px solid var(--earth-300); cursor: pointer;
  transition: all var(--t-base) var(--ease-out);
}
.btn-save:hover { border-color: var(--earth-500); background: var(--earth-50); transform: translateY(-2px); }
.btn-save.visible { display: inline-flex; }

.btn-secondary {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 9px 18px; border-radius: var(--r-md);
  background: var(--earth-100); color: var(--earth-700);
  border: 1px solid var(--earth-200); font-size: 13px;
  font-weight: 600; font-family: inherit; cursor: pointer; text-decoration: none;
  transition: all var(--t-fast);
}
.btn-secondary:hover { background: var(--earth-200); color: var(--earth-800); }


/* FORM FIELDS */
.settings-grid {
  display: grid; grid-template-columns: 1fr 1fr; gap: 18px;
}
@media (max-width: 640px) { .settings-grid { grid-template-columns: 1fr; } }

.field { display: flex; flex-direction: column; gap: 6px; }
.field.span-2 { grid-column: span 2; }
@media (max-width: 640px) { .field.span-2 { grid-column: span 1; } }

label {
  font-size: 12px; font-weight: 700; letter-spacing: 0.3px;
  color: var(--ink-500); text-transform: uppercase;
}

input[type="text"],
input[type="number"],
select,
textarea {
  border: 1.5px solid var(--earth-200); border-radius: var(--r-md);
  padding: 11px 14px; font-family: inherit; font-size: 14px; color: var(--ink-900);
  background: var(--white); transition: all var(--t-fast); outline: none; width: 100%;
}
input:hover, select:hover { border-color: var(--earth-400); }
input:focus, select:focus, textarea:focus {
  border-color: var(--earth-500); box-shadow: 0 0 0 3px rgba(98,166,82,0.15);
}
input::placeholder { color: var(--ink-200); }

.field-hint { font-size: 11px; color: var(--ink-300); }


/* MARGIN SLIDER (NEW FEATURE) */
.slider-wrap { position: relative; }
.slider-track-custom {
  position: relative; height: 6px; background: var(--earth-100);
  border-radius: 99px; margin: 8px 0 4px; cursor: pointer;
}
.slider-fill {
  position: absolute; left: 0; top: 0; height: 100%;
  background: linear-gradient(90deg, var(--earth-600), var(--earth-400));
  border-radius: 99px; pointer-events: none; transition: width var(--t-fast);
}
input[type="range"] {
  position: absolute; width: 100%; height: 6px; opacity: 0;
  top: 0; left: 0; cursor: pointer; margin: 0; padding: 0;
}
.slider-labels { display: flex; justify-content: space-between; font-size: 10px; color: var(--ink-300); font-weight: 600; }
.slider-val-display {
  display: inline-flex; align-items: center; gap: 4px;
  font-family: 'JetBrains Mono', monospace; font-size: 22px; font-weight: 700;
  color: var(--earth-700);
}
.slider-val-display sup { font-size: 13px; color: var(--earth-400); margin-top: -4px; }


/* RESULTS SECTION */
#results-section { display: none; }
#results-section.show { display: block; animation: fade-in 0.45s var(--ease-out); }

.metric-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 14px;
}

.metric-card {
  background: var(--earth-50); border: 1px solid var(--earth-100);
  border-radius: var(--r-lg); padding: 18px 20px;
  transition: transform var(--t-base) var(--ease-out), box-shadow var(--t-base);
}
.metric-card:hover { transform: translateY(-2px); box-shadow: var(--s-md); }
.metric-card.highlight {
  background: var(--earth-800); border-color: var(--earth-700);
  box-shadow: 0 4px 20px rgba(42,74,34,0.25);
}
.metric-card.highlight .m-label { color: var(--earth-300); }
.metric-card.highlight .m-val   { color: white; }
.metric-card.highlight .m-sub   { color: var(--earth-400); }

.m-icon  { font-size: 24px; margin-bottom: 10px; }
.m-label { font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: var(--ink-300); margin-bottom: 6px; }
.m-val   { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; color: var(--ink-900); line-height: 1; }
.m-val.mono { font-family: 'JetBrains Mono', monospace; font-size: 18px; }
.m-sub   { font-size: 11px; color: var(--ink-300); margin-top: 5px; }
.m-val.positive { color: var(--earth-600); }
.m-val.negative { color: var(--red-600); }


/* MARGIN BAR */
.margin-bar-container { padding: 4px 0 20px; }
.margin-bar-header {
  display: flex; justify-content: space-between; align-items: baseline;
  margin-bottom: 10px;
}
.margin-bar-left { font-size: 13px; color: var(--ink-400); }
.margin-bar-left strong { color: var(--ink-900); font-weight: 700; }
.margin-bar-right { font-size: 12px; color: var(--ink-300); }

.bar-track {
  height: 10px; background: var(--earth-100); border-radius: 99px; overflow: hidden;
  position: relative;
}
.bar-fill {
  height: 100%; border-radius: 99px;
  transition: width 0.8s var(--ease-out);
  background: linear-gradient(90deg, var(--earth-600), var(--earth-400));
}
.bar-fill.warn   { background: linear-gradient(90deg, var(--gold-600), var(--gold-400)); }
.bar-fill.danger { background: linear-gradient(90deg, var(--red-600), #e05858); }

.bar-target-line {
  position: absolute; top: 0; bottom: 0; width: 2px;
  background: rgba(0,0,0,0.25); border-radius: 1px;
}

.alert-box {
  display: flex; gap: 14px; align-items: flex-start;
  padding: 16px 18px; border-radius: var(--r-lg); margin-bottom: 20px;
}
.alert-box.ok   { background: var(--earth-50); border: 1px solid var(--earth-200); }
.alert-box.warn { background: var(--gold-50);  border: 1px solid var(--gold-300); }
.alert-box.bad  { background: var(--red-100);  border: 1px solid #f5b5b5; }

.alert-icon { font-size: 22px; flex-shrink: 0; line-height: 1; }
.alert-text strong { display: block; font-size: 13px; font-weight: 700; color: var(--ink-900); margin-bottom: 3px; }
.alert-text span   { font-size: 12px; color: var(--ink-400); line-height: 1.6; }

.compare-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px; }
.compare-cell {
  background: var(--earth-50); border: 1px solid var(--earth-100);
  border-radius: var(--r-md); padding: 14px 16px;
}
.cc-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: var(--ink-300); margin-bottom: 6px; }
.cc-val   { font-family: 'JetBrains Mono', monospace; font-size: 16px; font-weight: 600; color: var(--ink-900); }


/* DETAIL ITEMS (cost breakdown) */
.detail-list { display: flex; flex-direction: column; gap: 10px; }
.detail-item {
  display: flex; align-items: center; gap: 14px;
  padding: 14px 16px; border: 1px solid var(--earth-100);
  border-radius: var(--r-md); background: var(--earth-50);
  transition: all var(--t-fast);
}
.detail-item:hover { background: var(--earth-100); border-color: var(--earth-200); }

.di-rank {
  width: 28px; height: 28px; border-radius: var(--r-sm);
  background: var(--earth-200); color: var(--earth-800);
  font-size: 13px; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}

.di-body { flex: 1; min-width: 0; }
.di-name { font-size: 13px; font-weight: 700; color: var(--ink-900); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.di-meta { font-size: 11px; color: var(--ink-300); margin-top: 2px; }

.di-bar-wrap { margin-top: 6px; height: 4px; background: var(--earth-100); border-radius: 99px; overflow: hidden; }
.di-bar-fill { height: 100%; border-radius: 99px; background: var(--earth-500); transition: width 0.7s var(--ease-out); }

.di-right { text-align: right; flex-shrink: 0; }
.di-amount { display: block; font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; color: var(--earth-800); }
.di-pct    { display: block; font-size: 11px; color: var(--ink-300); margin-top: 2px; }


/* TOP 3 PODIUM */
.podium-list { display: flex; flex-direction: column; gap: 12px; }
.podium-item {
  display: flex; align-items: center; gap: 14px;
  padding: 16px 18px; border-radius: var(--r-lg); border: 1px solid var(--earth-100);
  background: var(--white);
}
.podium-item.rank-1 { background: linear-gradient(135deg, #fffbf0, #fef3d0); border-color: var(--gold-300); }
.podium-item.rank-2 { background: linear-gradient(135deg, #f0f0f8, #e8e8f4); border-color: #c0bde8; }
.podium-item.rank-3 { background: linear-gradient(135deg, #fdf2ec, #f8e4d5); border-color: var(--clay-200); }

.podium-medal { font-size: 28px; flex-shrink: 0; line-height: 1; }
.podium-body { flex: 1; min-width: 0; }
.podium-name { font-size: 14px; font-weight: 700; color: var(--ink-900); }
.podium-bar-row { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
.podium-track { flex: 1; height: 5px; background: rgba(0,0,0,0.08); border-radius: 99px; overflow: hidden; }
.podium-fill  { height: 100%; border-radius: 99px; transition: width 0.8s var(--ease-out); }
.podium-pct   { font-size: 12px; font-weight: 700; min-width: 36px; }
.podium-cost  { text-align: right; flex-shrink: 0; }
.podium-cost-val { font-family: 'JetBrains Mono', monospace; font-size: 14px; font-weight: 700; color: var(--ink-900); }


/* TIPS */
.tips-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
@media (max-width: 640px) { .tips-grid { grid-template-columns: 1fr; } }

.tip-item {
  display: flex; gap: 14px; align-items: flex-start;
  padding: 16px 18px; border-radius: var(--r-lg);
  border: 1px solid var(--earth-100); background: var(--earth-50);
  transition: all var(--t-fast);
}
.tip-item:hover { background: var(--earth-100); border-color: var(--earth-200); transform: translateY(-1px); }

.tip-icon-wrap {
  width: 38px; height: 38px; border-radius: var(--r-md);
  background: var(--earth-200); display: flex; align-items: center;
  justify-content: center; font-size: 18px; flex-shrink: 0;
}
.tip-title { font-size: 13px; font-weight: 700; color: var(--ink-900); margin-bottom: 4px; }
.tip-desc  { font-size: 12px; color: var(--ink-400); line-height: 1.5; }


/* HISTORY PAGE — STATS ROW */
.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-bottom: 20px; }
@media (max-width: 600px) { .stats-row { grid-template-columns: 1fr; } }

.stat-card {
  background: var(--white); border: 1px solid var(--earth-200);
  border-radius: var(--r-xl); padding: 20px 22px;
  display: flex; align-items: center; gap: 14px;
  box-shadow: var(--s-xs);
}
.stat-card-icon {
  width: 48px; height: 48px; border-radius: var(--r-md);
  background: var(--earth-100); display: flex; align-items: center;
  justify-content: center; font-size: 24px; flex-shrink: 0;
}
.stat-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: var(--ink-300); margin-bottom: 4px; }
.stat-val   { font-size: 22px; font-weight: 800; letter-spacing: -0.5px; color: var(--ink-900); line-height: 1; }
.stat-sub   { font-size: 11px; color: var(--ink-300); margin-top: 4px; }


/* HISTORY ITEMS */
.history-list-wrap {
  background: var(--white); border: 1px solid var(--earth-200);
  border-radius: var(--r-xl); overflow: hidden; box-shadow: var(--s-sm);
}

.history-search-bar {
  display: flex; align-items: center; gap: 10px; padding: 14px 20px;
  border-bottom: 1px solid var(--earth-100); background: var(--earth-50);
}
.history-search-bar input {
  flex: 1; border: 1px solid var(--earth-200); border-radius: var(--r-md);
  padding: 9px 14px; font-size: 13px;
}
.history-sort-sel {
  border: 1px solid var(--earth-200); border-radius: var(--r-md);
  padding: 9px 12px; font-size: 12px; color: var(--ink-500);
  background: var(--white); cursor: pointer; font-family: inherit;
}

.history-item {
  display: flex; align-items: center; gap: 16px;
  padding: 18px 22px; border-bottom: 1px solid var(--earth-50);
  transition: background var(--t-fast);
}
.history-item:last-child { border-bottom: none; }
.history-item:hover { background: var(--earth-50); }

.hi-avatar {
  width: 46px; height: 46px; border-radius: var(--r-md);
  background: var(--earth-100); border: 1px solid var(--earth-200);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; flex-shrink: 0; font-weight: 700;
}

.hi-body { flex: 1; min-width: 0; }
.hi-name { font-size: 14px; font-weight: 700; color: var(--ink-900); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hi-meta { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; margin-top: 4px; }
.hi-kat  {
  font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 99px;
  background: var(--earth-100); color: var(--earth-700); border: 1px solid var(--earth-200);
}
.hi-date { font-size: 11px; color: var(--ink-300); }

.hi-numbers { display: flex; gap: 20px; margin-top: 8px; }
.hi-num { }
.hi-num-label { font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; color: var(--ink-300); }
.hi-num-val   { font-family: 'JetBrains Mono', monospace; font-size: 13px; font-weight: 600; color: var(--ink-900); }

.hi-margin-badge {
  padding: 3px 10px; border-radius: 99px;
  font-size: 12px; font-weight: 700; flex-shrink: 0;
}
.hi-margin-badge.ok   { background: var(--earth-100); color: var(--earth-700); }
.hi-margin-badge.warn { background: var(--gold-100);  color: var(--gold-600); }
.hi-margin-badge.bad  { background: var(--red-100);   color: var(--red-600); }

.hi-actions { display: flex; gap: 6px; flex-shrink: 0; }
.hi-action {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 7px 12px; border-radius: var(--r-md); font-size: 12px; font-weight: 600;
  cursor: pointer; font-family: inherit; border: 1px solid var(--earth-200);
  background: var(--white); color: var(--ink-500);
  transition: all var(--t-fast); white-space: nowrap;
}
.hi-action:hover { background: var(--earth-100); color: var(--earth-700); border-color: var(--earth-300); }
.hi-action.delete:hover { background: var(--red-100); color: var(--red-600); border-color: #f5b5b5; }


/* EMPTY STATE */
.empty-state {
  text-align: center; padding: 60px 24px;
}
.es-icon { font-size: 52px; margin-bottom: 16px; }
.es-title { font-size: 18px; font-weight: 700; color: var(--ink-700); margin-bottom: 8px; }
.es-desc  { font-size: 14px; color: var(--ink-300); max-width: 320px; margin: 0 auto 24px; line-height: 1.6; }

.empty-link {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 12px 24px; border-radius: var(--r-lg);
  background: var(--earth-800); color: white;
  font-size: 14px; font-weight: 600; text-decoration: none;
  box-shadow: 0 4px 14px rgba(42,74,34,0.3);
  transition: all var(--t-base) var(--ease-out);
}
.empty-link:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(42,74,34,0.35); }


/* DETAIL PAGE */
.detail-hero-card {
  background: var(--earth-800); border-radius: var(--r-xl);
  padding: 28px 30px; margin-bottom: 20px;
  display: flex; align-items: flex-start; justify-content: space-between;
  gap: 20px; flex-wrap: wrap;
  box-shadow: 0 8px 30px rgba(42,74,34,0.25);
}
.detail-hero-kat {
  display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: 0.8px;
  text-transform: uppercase; padding: 4px 12px; border-radius: 99px;
  background: rgba(255,255,255,0.1); color: var(--earth-300); margin-bottom: 10px;
}
.detail-hero-name { font-size: 26px; font-weight: 800; color: white; letter-spacing: -0.5px; margin-bottom: 8px; }
.detail-hero-ts { font-size: 12px; color: var(--earth-400); }
.detail-hero-note { font-size: 12px; color: var(--earth-300); margin-top: 6px; font-style: italic; }
.detail-hero-actions { display: flex; gap: 8px; flex-shrink: 0; }

.btn-back {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 10px 18px; border-radius: var(--r-md);
  background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
  color: white; font-size: 13px; font-weight: 600; font-family: inherit;
  cursor: pointer; text-decoration: none; transition: all var(--t-fast);
}
.btn-back:hover { background: rgba(255,255,255,0.18); }

.btn-export {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 10px 18px; border-radius: var(--r-md);
  background: var(--gold-400); border: none;
  color: var(--clay-800); font-size: 13px; font-weight: 700; font-family: inherit;
  cursor: pointer; transition: all var(--t-fast);
  box-shadow: 0 2px 8px rgba(240,160,48,0.35);
}
.btn-export:hover { background: var(--gold-300); transform: translateY(-1px); }


/* TOAST NOTIFICATIONS */
.toast {
  position: fixed; bottom: 24px; right: 24px; z-index: 9999;
  display: flex; align-items: center; gap: 10px;
  padding: 14px 20px; border-radius: var(--r-lg);
  font-size: 14px; font-weight: 600; font-family: 'Sora', sans-serif;
  box-shadow: var(--s-lg); max-width: 340px;
  animation: toast-in 0.35s var(--ease-out);
}
.toast-ok   { background: var(--earth-800); color: white; }
.toast-warn { background: var(--gold-100);  color: var(--gold-600); border: 1px solid var(--gold-300); }
.toast-bad  { background: #fdecea; color: var(--red-600); border: 1px solid #f5b5b5; }
.toast-icon { font-size: 18px; }


/* LOADING SKELETON */
.skeleton {
  background: linear-gradient(90deg, var(--earth-100) 25%, var(--earth-50) 50%, var(--earth-100) 75%);
  background-size: 200% 100%; animation: skeleton-shimmer 1.4s ease-in-out infinite;
  border-radius: var(--r-sm);
}


/* FOOTER */
.site-footer {
  background: var(--earth-900); color: var(--earth-400); text-align: center;
  padding: 40px 24px; border-top: 1px solid var(--earth-800);
}
.footer-logo {
  width: 44px; height: 44px; margin: 0 auto 12px;
  background: rgba(255,255,255,0.9); border-radius: var(--r-md);
  display: flex; align-items: center; justify-content: center; padding: 5px;
}
.footer-logo img { width: 100%; height: 100%; object-fit: contain; }
.footer-name { font-size: 16px; font-weight: 700; color: white; margin-bottom: 6px; }
.footer-sub  { font-size: 12px; color: var(--earth-500); line-height: 1.8; }
.footer-links { display: flex; justify-content: center; gap: 20px; margin-top: 16px; flex-wrap: wrap; }
.footer-link { font-size: 12px; color: var(--earth-500); text-decoration: none; transition: color var(--t-fast); }
.footer-link:hover { color: var(--earth-300); }


/* RESPONSIVE */
@media (max-width: 760px) {
  .header-inner { padding: 0 16px; }
  .hero { padding: 52px 16px 72px; }
  .hero-title { font-size: 32px; }
  .main-wrap { padding: 28px 16px 60px; }
  .card-body { padding: 16px; }
  .card-head { padding: 14px 16px; }
  .metric-grid { grid-template-columns: 1fr 1fr; }
  .compare-grid { grid-template-columns: 1fr; }
  .tips-grid { grid-template-columns: 1fr; }
  .history-item { flex-wrap: wrap; }
  .hi-actions { width: 100%; }
  .hi-action { flex: 1; justify-content: center; }
}
@media (max-width: 480px) {
  .metric-grid { grid-template-columns: 1fr; }
  .stats-row { grid-template-columns: 1fr; }
  .logo-sub { display: none; }
}


/* ANIMATIONS */
@keyframes card-in {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fade-in {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes toast-in {
  from { opacity: 0; transform: translateY(12px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.6; transform: scale(0.8); }
}
@keyframes skeleton-shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
@keyframes row-in {
  from { opacity: 0; transform: translateX(-10px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes row-out {
  from { opacity: 1; transform: translateX(0); max-height: 60px; }
  to   { opacity: 0; transform: translateX(10px); max-height: 0; padding: 0; }
}


/* UTILITY */
.mono { font-family: 'JetBrains Mono', monospace; }
.text-muted { color: var(--ink-300); }
.mt-0 { margin-top: 0 !important; }
.loading-spinner { display: inline-block; animation: spin 0.7s linear infinite; }


/* AI CHAT WIDGET */

/* Floating Button */
.ai-chat-btn {
  position: fixed; bottom: 28px; right: 28px; z-index: 1000;
  width: 58px; height: 58px; border-radius: 50%;
  background: linear-gradient(145deg, var(--earth-800), var(--earth-600));
  border: none; cursor: pointer;
  box-shadow: 0 4px 20px rgba(42,74,34,0.45), 0 2px 8px rgba(0,0,0,0.15);
  display: flex; align-items: center; justify-content: center;
  font-size: 26px; transition: all 0.25s var(--ease-out);
  animation: chat-btn-in 0.5s var(--ease-out) 0.8s both;
}
.ai-chat-btn:hover {
  transform: scale(1.1) translateY(-2px);
  box-shadow: 0 8px 28px rgba(42,74,34,0.5), 0 4px 12px rgba(0,0,0,0.2);
}
.ai-chat-btn:active { transform: scale(0.96); }
.ai-chat-btn .chat-btn-badge {
  position: absolute; top: -2px; right: -2px;
  width: 18px; height: 18px; border-radius: 50%;
  background: var(--gold-400); border: 2px solid var(--earth-50);
  font-size: 9px; font-weight: 800; color: var(--clay-800);
  display: flex; align-items: center; justify-content: center;
}

/* Chat Panel */
.ai-chat-panel {
  position: fixed; bottom: 100px; right: 28px; z-index: 999;
  width: 380px; max-height: 560px;
  background: var(--white); border: 1px solid var(--earth-200);
  border-radius: var(--r-xl); box-shadow: var(--s-xl);
  display: flex; flex-direction: column; overflow: hidden;
  transform: scale(0.92) translateY(20px); opacity: 0;
  pointer-events: none;
  transition: all 0.28s var(--ease-out);
  transform-origin: bottom right;
}
.ai-chat-panel.open {
  transform: scale(1) translateY(0); opacity: 1; pointer-events: all;
}

@media (max-width: 480px) {
  .ai-chat-panel {
    width: calc(100vw - 24px); right: 12px; bottom: 88px;
  }
  .ai-chat-btn { bottom: 20px; right: 16px; }
}

/* Chat Header */
.chat-header {
  background: linear-gradient(135deg, var(--earth-900), var(--earth-700));
  padding: 16px 18px; display: flex; align-items: center; gap: 12px;
  flex-shrink: 0;
}
.chat-header-avatar {
  width: 40px; height: 40px; border-radius: 50%;
  background: rgba(255,255,255,0.12); border: 1.5px solid rgba(255,255,255,0.2);
  display: flex; align-items: center; justify-content: center; font-size: 20px;
  flex-shrink: 0;
}
.chat-header-info { flex: 1; }
.chat-header-name { font-size: 14px; font-weight: 700; color: white; letter-spacing: -0.2px; }
.chat-header-status { font-size: 11px; color: var(--earth-300); display: flex; align-items: center; gap: 5px; margin-top: 2px; }
.chat-status-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--earth-400); animation: pulse-dot 2s infinite; }
.chat-header-close {
  background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.15);
  color: white; border-radius: var(--r-sm); width: 30px; height: 30px;
  cursor: pointer; font-size: 14px; display: flex; align-items: center; justify-content: center;
  transition: background var(--t-fast); flex-shrink: 0;
}
.chat-header-close:hover { background: rgba(255,255,255,0.2); }

/* Quick Prompts */
.chat-quick-prompts {
  display: flex; gap: 6px; flex-wrap: wrap;
  padding: 10px 14px; border-bottom: 1px solid var(--earth-100);
  background: var(--earth-50); flex-shrink: 0;
}
.quick-prompt-btn {
  font-size: 11px; font-weight: 600; padding: 5px 11px; border-radius: 99px;
  border: 1px solid var(--earth-200); background: var(--white);
  color: var(--earth-700); cursor: pointer; font-family: inherit;
  transition: all var(--t-fast); white-space: nowrap;
}
.quick-prompt-btn:hover { background: var(--earth-100); border-color: var(--earth-400); }

/* Chat Messages */
.chat-messages {
  flex: 1; overflow-y: auto; padding: 16px 14px;
  display: flex; flex-direction: column; gap: 12px;
  scroll-behavior: smooth;
}

.chat-bubble {
  max-width: 86%; display: flex; flex-direction: column; gap: 3px;
}
.chat-bubble.user { align-self: flex-end; align-items: flex-end; }
.chat-bubble.ai   { align-self: flex-start; align-items: flex-start; }

.bubble-content {
  padding: 11px 14px; border-radius: var(--r-lg); font-size: 13px; line-height: 1.6;
}
.chat-bubble.user .bubble-content {
  background: var(--earth-800); color: white;
  border-radius: var(--r-lg) var(--r-lg) 4px var(--r-lg);
}
.chat-bubble.ai .bubble-content {
  background: var(--earth-50); color: var(--ink-900);
  border: 1px solid var(--earth-100);
  border-radius: var(--r-lg) var(--r-lg) var(--r-lg) 4px;
}
.bubble-time {
  font-size: 10px; color: var(--ink-300); padding: 0 4px;
}

/* Typing indicator */
.typing-indicator {
  display: flex; gap: 4px; align-items: center; padding: 12px 16px;
  background: var(--earth-50); border: 1px solid var(--earth-100);
  border-radius: var(--r-lg) var(--r-lg) var(--r-lg) 4px;
  width: fit-content; align-self: flex-start;
}
.typing-dot {
  width: 7px; height: 7px; border-radius: 50%; background: var(--earth-400);
  animation: typing-bounce 1.2s ease-in-out infinite;
}
.typing-dot:nth-child(2) { animation-delay: 0.2s; }
.typing-dot:nth-child(3) { animation-delay: 0.4s; }

/* Chat Input */
.chat-input-wrap {
  padding: 12px 14px; border-top: 1px solid var(--earth-100);
  display: flex; gap: 8px; align-items: flex-end; flex-shrink: 0;
  background: var(--white);
}
.chat-input {
  flex: 1; border: 1.5px solid var(--earth-200); border-radius: var(--r-md);
  padding: 10px 13px; font-family: inherit; font-size: 13px; color: var(--ink-900);
  background: var(--earth-50); resize: none; outline: none;
  max-height: 90px; min-height: 40px; line-height: 1.5;
  transition: all var(--t-fast);
}
.chat-input:focus { border-color: var(--earth-500); background: white; box-shadow: 0 0 0 3px rgba(98,166,82,0.12); }
.chat-input::placeholder { color: var(--ink-200); }

.chat-send-btn {
  width: 40px; height: 40px; border-radius: var(--r-md);
  background: var(--earth-800); border: none; cursor: pointer;
  color: white; font-size: 17px; display: flex; align-items: center; justify-content: center;
  transition: all var(--t-fast); flex-shrink: 0;
}
.chat-send-btn:hover { background: var(--earth-700); transform: scale(1.05); }
.chat-send-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

/* Empty chat */
.chat-empty {
  text-align: center; padding: 20px 16px;
  display: flex; flex-direction: column; align-items: center; gap: 8px;
}
.chat-empty-icon { font-size: 36px; }
.chat-empty-title { font-size: 14px; font-weight: 700; color: var(--ink-700); }
.chat-empty-sub   { font-size: 12px; color: var(--ink-300); line-height: 1.5; max-width: 220px; }

@keyframes chat-btn-in {
  from { opacity: 0; transform: scale(0.5) translateY(20px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes typing-bounce {
  0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
  40%           { transform: translateY(-6px); opacity: 1; }
}
