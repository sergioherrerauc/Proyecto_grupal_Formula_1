/* ==========================================================================
   ¿TODOS PUEDEN GANAR? — FÓRMULA 1 EN NÚMEROS
   JavaScript Vanilla Autocontenido (0 dependencias externas)
   ========================================================================== */

(function () {
  'use strict';

  function globalRestoreScrollAndHideIntro() {
    var docEl = document.documentElement;
    var body = document.body;
    if (docEl) {
      docEl.classList.add('intro-done');
      docEl.style.setProperty('overflow-x', 'hidden');
      docEl.style.setProperty('overflow-y', 'auto', 'important');
      docEl.style.setProperty('height', 'auto', 'important');
    }
    if (body) {
      body.classList.add('intro-done');
      body.style.setProperty('overflow-x', 'hidden');
      body.style.setProperty('overflow-y', 'auto', 'important');
      body.style.setProperty('height', 'auto', 'important');
    }
    var overlay = document.getElementById('intro-overlay');
    if (overlay) {
      overlay.classList.add('is-hidden');
      overlay.style.setProperty('display', 'none', 'important');
      overlay.style.setProperty('pointer-events', 'none', 'important');
    }
  }

  // Salvaguarda incondicional de 3.8s independiente del ciclo de carga del DOM
  setTimeout(globalRestoreScrollAndHideIntro, 3800);

  // Restaura scroll e intro si el navegador móvil restaura desde bfcache tras recargar/volver
  window.addEventListener('pageshow', function (event) {
    if (event && event.persisted) {
      globalRestoreScrollAndHideIntro();
    }
  });

  window.__f1ImgFallback = function (img, title, filename) {
    if (!img || !img.parentNode) return;
    var safeTitle = String(title || 'ARCHIVO EDITORIAL').replace(/[<>&"]/g, '');
    var safeFile = String(filename || '').replace(/[<>&"]/g, '');
    var card = document.createElement('div');
    card.className = 'img-fallback-card';
    card.setAttribute('role', 'img');
    card.setAttribute('aria-label', safeTitle);
    card.innerHTML =
      '<span class="img-fallback-eyebrow">/// ' + safeTitle + '</span>' +
      '<div>' +
      '<div class="img-fallback-title">Fórmula 1 en Números</div>' +
      (safeFile ? '<span class="img-fallback-sub">Recurso local: ./assets/img/' + safeFile + '</span>' : '') +
      '</div>';
    img.parentNode.replaceChild(card, img);
  };

  window.__f1LogoFallback = function (img, shortCode, color) {
    if (!img || !img.parentNode) return;
    var safeCode = String(shortCode || 'F1').replace(/[<>&"]/g, '');
    var safeColor = String(color || '#FDFDFD').replace(/[<>&"]/g, '');
    var badge = document.createElement('span');
    badge.className = (img.className ? img.className + ' ' : '') + 'team-logo-fallback';
    badge.style.color = safeColor;
    badge.style.borderColor = safeColor;
    badge.setAttribute('aria-hidden', 'true');
    badge.textContent = safeCode;
    img.parentNode.replaceChild(badge, img);
  };

  function initWebstory() {

  /* ------------------------------------------------------------------------
     1. SVG HELPERS (Monoplaza F1 y Logos Oficiales)
     ------------------------------------------------------------------------ */
  function createCarSvg(color, accent, rotateRight) {
    var styleAttr = rotateRight ? ' style="transform:rotate(90deg)"' : '';
    return (
      '<svg viewBox="0 0 160 360" aria-hidden="true"' + styleAttr + '>' +
      '<path d="M16 58 L80 34 L144 58 L148 76 L80 62 L12 76 Z" fill="' + color + '" stroke="' + accent + '" stroke-width="1.8"/>' +
      '<path d="M22 64 L70 46 M90 46 L138 64" stroke="' + accent + '" stroke-width="2.2" opacity="0.9"/>' +
      '<path d="M20 71 L74 55 M86 55 L140 71" stroke="#111111" stroke-width="2.4" opacity="0.85"/>' +
      '<rect x="11" y="54" width="6" height="30" rx="1.5" fill="#151515" stroke="' + accent + '" stroke-width="1.2"/>' +
      '<rect x="143" y="54" width="6" height="30" rx="1.5" fill="#151515" stroke="' + accent + '" stroke-width="1.2"/>' +
      '<path d="M68 38 L92 38 L96 130 L64 130 Z" fill="' + color + '" stroke="' + accent + '" stroke-width="1.6"/>' +
      '<path d="M74 52 L86 52 L87 112 L73 112 Z" fill="' + accent + '" opacity="0.22"/>' +
      '<rect x="75" y="42" width="10" height="4" fill="#111111"/>' +
      '<path d="M36 96 L65 104 M36 118 L66 113 M124 96 L95 104 M124 118 L94 113" stroke="#D9D9D9" stroke-width="3.2" stroke-linecap="round"/>' +
      '<rect x="13" y="82" width="24" height="54" rx="6" fill="#101010" stroke="#323232" stroke-width="1.8"/>' +
      '<rect x="123" y="82" width="24" height="54" rx="6" fill="#101010" stroke="#323232" stroke-width="1.8"/>' +
      '<rect x="15" y="88" width="20" height="42" rx="4" fill="none" stroke="#E21E20" stroke-width="2.2"/>' +
      '<rect x="125" y="88" width="20" height="42" rx="4" fill="none" stroke="#E21E20" stroke-width="2.2"/>' +
      '<path d="M38 136 L122 136 L128 274 L32 274 Z" fill="#131313" stroke="#2D2D2D" stroke-width="1.8"/>' +
      '<path d="M38 148 L48 148 L45 256 L35 256 Z" fill="' + accent + '" opacity="0.18"/>' +
      '<path d="M122 148 L112 148 L115 256 L125 256 Z" fill="' + accent + '" opacity="0.18"/>' +
      '<path d="M62 126 L98 126 L120 158 L114 252 L92 294 L68 294 L46 252 L40 158 Z" fill="' + color + '" stroke="' + accent + '" stroke-width="1.8"/>' +
      '<path d="M44 162 L60 156 L58 182 L46 182 Z" fill="#080808"/>' +
      '<path d="M116 162 L100 156 L102 182 L114 182 Z" fill="#080808"/>' +
      '<path d="M52 192 L58 242 M108 192 L102 242" stroke="' + accent + '" stroke-width="3" opacity="0.88" stroke-linecap="round"/>' +
      '<ellipse cx="80" cy="192" rx="12" ry="20" fill="#080808" stroke="' + accent + '" stroke-width="1.4"/>' +
      '<circle cx="80" cy="196" r="8.5" fill="' + accent + '"/>' +
      '<path d="M73 192 Q80 186 87 192" stroke="#111111" stroke-width="3" fill="none"/>' +
      '<path d="M68 198 Q68 170 80 164 Q92 170 92 198" fill="none" stroke="#D9D9D9" stroke-width="3.4" stroke-linecap="round"/>' +
      '<line x1="80" y1="164" x2="80" y2="177" stroke="#D9D9D9" stroke-width="3.4"/>' +
      '<path d="M73 212 L87 212 L84 226 L76 226 Z" fill="#090909" stroke="' + accent + '" stroke-width="1.2"/>' +
      '<path d="M78 226 L82 226 L81 292 L79 292 Z" fill="' + accent + '" opacity="0.9"/>' +
      '<path d="M38 264 L66 270 M38 288 L68 281 M122 264 L94 270 M122 288 L92 281" stroke="#D9D9D9" stroke-width="3.2" stroke-linecap="round"/>' +
      '<rect x="10" y="250" width="28" height="62" rx="7" fill="#101010" stroke="#323232" stroke-width="1.8"/>' +
      '<rect x="122" y="250" width="28" height="62" rx="7" fill="#101010" stroke="#323232" stroke-width="1.8"/>' +
      '<rect x="13" y="257" width="22" height="48" rx="5" fill="none" stroke="#E21E20" stroke-width="2.6"/>' +
      '<rect x="125" y="257" width="22" height="48" rx="5" fill="none" stroke="#E21E20" stroke-width="2.6"/>' +
      '<rect x="30" y="314" width="100" height="24" rx="2.5" fill="' + color + '" stroke="' + accent + '" stroke-width="1.8"/>' +
      '<line x1="36" y1="324" x2="124" y2="324" stroke="#111111" stroke-width="3"/>' +
      '<line x1="36" y1="330" x2="124" y2="330" stroke="' + accent + '" stroke-width="2"/>' +
      '<rect x="76" y="338" width="8" height="5" rx="1.5" fill="#FF3B30"/>' +
      '</svg>'
    );
  }

  var TEAM_LOGOS_META = {
    ferrari: { src: './assets/logos/ferrari.png', shortCode: 'FER', color: '#E10600' },
    mercedes: { src: './assets/logos/mercedes.png', shortCode: 'MER', color: '#00D2BE' },
    redbull: { src: './assets/logos/redbull.png', shortCode: 'RBR', color: '#497BFF' },
    mclaren: { src: './assets/logos/mclaren.png', shortCode: 'MCL', color: '#FF8700' },
    renault: { src: './assets/logos/renault.png', shortCode: 'REN', color: '#FFDF39' },
    brawngp: { src: './assets/logos/brawn.png', shortCode: 'BGP', color: '#B9EF38' },
    williams: { src: './assets/logos/williams.png', shortCode: 'WIL', color: '#005AFF' },
    astonmartin: { src: './assets/logos/astonmartin.png', shortCode: 'AMR', color: '#006F62' },
    alpine: { src: './assets/logos/alpine.png', shortCode: 'ALP', color: '#0090FF' },
    haas: { src: './assets/logos/haas.png', shortCode: 'HAA', color: '#B6BABD' },
    sauber: { src: './assets/logos/sauber.png', shortCode: 'SAU', color: '#52E252' },
    racingbulls: { src: './assets/logos/rb.png', shortCode: 'RB', color: '#3671C6' }
  };

  function getTeamLogoSvg(teamId) {
    var meta = TEAM_LOGOS_META[teamId];
    if (meta) {
      return (
        '<img src="' + meta.src + '" alt="" referrerpolicy="no-referrer" ' +
        'style="width:100%;height:100%;object-fit:contain;display:block;" ' +
        'onerror="window.__f1LogoFallback && window.__f1LogoFallback(this, \'' + meta.shortCode + '\', \'' + meta.color + '\')" />'
      );
    }
    return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="#333" stroke="#D9D9D9" stroke-width="2"/><path d="M13 20h14M20 13v14" stroke="#D9D9D9" stroke-width="2.5"/></svg>';
  }

  /* ------------------------------------------------------------------------
     2. BASES DE DATOS OFICIALES (TEMPORADAS 2000–2025)
     ------------------------------------------------------------------------ */
  var teamsChampions = [
    { id: 'mercedes', shortCode: 'MER', name: 'Mercedes', color: '#00D2BE', icon: TEAM_LOGOS_META.mercedes.src, years: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021] },
    { id: 'ferrari', shortCode: 'FER', name: 'Ferrari', color: '#FF303D', icon: TEAM_LOGOS_META.ferrari.src, years: [2000, 2001, 2002, 2003, 2004, 2007, 2008] },
    { id: 'redbull', shortCode: 'RBR', name: 'Red Bull', color: '#497BFF', icon: TEAM_LOGOS_META.redbull.src, years: [2010, 2011, 2012, 2013, 2022, 2023] },
    { id: 'mclaren', shortCode: 'MCL', name: 'McLaren', color: '#FF8700', icon: TEAM_LOGOS_META.mclaren.src, years: [2024, 2025] },
    { id: 'renault', shortCode: 'REN', name: 'Renault', color: '#FFDF39', icon: TEAM_LOGOS_META.renault.src, years: [2005, 2006] },
    { id: 'brawngp', shortCode: 'BGP', name: 'Brawn GP', color: '#B9EF38', icon: TEAM_LOGOS_META.brawngp.src, years: [2009] }
  ];

  var CHAMPION_WIN_DATA = [
    { season: 2000, totalRaces: 17, champion: 'Michael Schumacher', team: 'Ferrari', wins: 9, winPct: 52.94 },
    { season: 2001, totalRaces: 17, champion: 'Michael Schumacher', team: 'Ferrari', wins: 9, winPct: 52.94 },
    { season: 2002, totalRaces: 17, champion: 'Michael Schumacher', team: 'Ferrari', wins: 11, winPct: 64.71 },
    { season: 2003, totalRaces: 16, champion: 'Michael Schumacher', team: 'Ferrari', wins: 6, winPct: 37.50 },
    { season: 2004, totalRaces: 18, champion: 'Michael Schumacher', team: 'Ferrari', wins: 13, winPct: 72.22 },
    { season: 2005, totalRaces: 19, champion: 'Fernando Alonso', team: 'Renault', wins: 7, winPct: 36.84 },
    { season: 2006, totalRaces: 18, champion: 'Fernando Alonso', team: 'Renault', wins: 7, winPct: 38.89 },
    { season: 2007, totalRaces: 17, champion: 'Kimi Räikkönen', team: 'Ferrari', wins: 6, winPct: 35.29 },
    { season: 2008, totalRaces: 18, champion: 'Lewis Hamilton', team: 'McLaren Mercedes', wins: 5, winPct: 27.78 },
    { season: 2009, totalRaces: 17, champion: 'Jenson Button', team: 'Brawn Mercedes', wins: 6, winPct: 35.29 },
    { season: 2010, totalRaces: 19, champion: 'Sebastian Vettel', team: 'Red Bull Racing Renault', wins: 5, winPct: 26.32 },
    { season: 2011, totalRaces: 19, champion: 'Sebastian Vettel', team: 'Red Bull Racing Renault', wins: 11, winPct: 57.89 },
    { season: 2012, totalRaces: 20, champion: 'Sebastian Vettel', team: 'Red Bull Racing Renault', wins: 5, winPct: 25.00 },
    { season: 2013, totalRaces: 19, champion: 'Sebastian Vettel', team: 'Red Bull Racing Renault', wins: 13, winPct: 68.42 },
    { season: 2014, totalRaces: 19, champion: 'Lewis Hamilton', team: 'Mercedes', wins: 11, winPct: 57.89 },
    { season: 2015, totalRaces: 19, champion: 'Lewis Hamilton', team: 'Mercedes', wins: 10, winPct: 52.63 },
    { season: 2016, totalRaces: 21, champion: 'Nico Rosberg', team: 'Mercedes', wins: 9, winPct: 42.86 },
    { season: 2017, totalRaces: 20, champion: 'Lewis Hamilton', team: 'Mercedes', wins: 9, winPct: 45.00 },
    { season: 2018, totalRaces: 21, champion: 'Lewis Hamilton', team: 'Mercedes', wins: 11, winPct: 52.38 },
    { season: 2019, totalRaces: 21, champion: 'Lewis Hamilton', team: 'Mercedes', wins: 11, winPct: 52.38 },
    { season: 2020, totalRaces: 17, champion: 'Lewis Hamilton', team: 'Mercedes', wins: 11, winPct: 64.71 },
    { season: 2021, totalRaces: 22, champion: 'Max Verstappen', team: 'Red Bull Racing Honda', wins: 10, winPct: 45.45 },
    { season: 2022, totalRaces: 22, champion: 'Max Verstappen', team: 'Red Bull Racing RBPT', wins: 15, winPct: 68.18 },
    { season: 2023, totalRaces: 22, champion: 'Max Verstappen', team: 'Red Bull Racing Honda RBPT', wins: 19, winPct: 86.36 },
    { season: 2024, totalRaces: 24, champion: 'Max Verstappen', team: 'Red Bull Racing Honda RBPT', wins: 9, winPct: 37.50 },
    { season: 2025, totalRaces: 24, champion: 'Lando Norris', team: 'McLaren', wins: 7, winPct: 29.17 }
  ];

  var FIRST_VS_SECOND_DATA = [
    { year: 2000, champion: 'Michael Schumacher', firstTeam: 'Ferrari', firstPoints: 108, secondTeam: 'Mercedes', secondPoints: 89, gap: 19 },
    { year: 2001, champion: 'Michael Schumacher', firstTeam: 'Ferrari', firstPoints: 123, secondTeam: 'Mercedes', secondPoints: 65, gap: 58 },
    { year: 2002, champion: 'Michael Schumacher', firstTeam: 'Ferrari', firstPoints: 144, secondTeam: 'Ferrari', secondPoints: 77, gap: 67 },
    { year: 2003, champion: 'Michael Schumacher', firstTeam: 'Ferrari', firstPoints: 93, secondTeam: 'Mercedes', secondPoints: 91, gap: 2 },
    { year: 2004, champion: 'Michael Schumacher', firstTeam: 'Ferrari', firstPoints: 148, secondTeam: 'Ferrari', secondPoints: 114, gap: 34 },
    { year: 2005, champion: 'Fernando Alonso', firstTeam: 'Renault', firstPoints: 133, secondTeam: 'Mercedes', secondPoints: 112, gap: 21 },
    { year: 2006, champion: 'Fernando Alonso', firstTeam: 'Renault', firstPoints: 134, secondTeam: 'Ferrari', secondPoints: 121, gap: 13 },
    { year: 2007, champion: 'Kimi Räikkönen', firstTeam: 'Ferrari', firstPoints: 110, secondTeam: 'Mercedes', secondPoints: 109, gap: 1 },
    { year: 2008, champion: 'Lewis Hamilton', firstTeam: 'McLaren', firstPoints: 98, secondTeam: 'Ferrari', secondPoints: 97, gap: 1 },
    { year: 2009, champion: 'Jenson Button', firstTeam: 'Brawn', firstPoints: 95, secondTeam: 'RBR Renault', secondPoints: 84, gap: 11 },
    { year: 2010, champion: 'Sebastian Vettel', firstTeam: 'Red Bull', firstPoints: 256, secondTeam: 'Ferrari', secondPoints: 252, gap: 4 },
    { year: 2011, champion: 'Sebastian Vettel', firstTeam: 'Red Bull', firstPoints: 392, secondTeam: 'McLaren Mercedes', secondPoints: 270, gap: 122 },
    { year: 2012, champion: 'Sebastian Vettel', firstTeam: 'Red Bull', firstPoints: 281, secondTeam: 'Ferrari', secondPoints: 278, gap: 3 },
    { year: 2013, champion: 'Sebastian Vettel', firstTeam: 'Red Bull', firstPoints: 397, secondTeam: 'Ferrari', secondPoints: 242, gap: 155 },
    { year: 2014, champion: 'Lewis Hamilton', firstTeam: 'Mercedes', firstPoints: 384, secondTeam: 'Mercedes', secondPoints: 317, gap: 67 },
    { year: 2015, champion: 'Lewis Hamilton', firstTeam: 'Mercedes', firstPoints: 381, secondTeam: 'Mercedes', secondPoints: 322, gap: 59 },
    { year: 2016, champion: 'Nico Rosberg', firstTeam: 'Mercedes', firstPoints: 385, secondTeam: 'Mercedes', secondPoints: 380, gap: 5 },
    { year: 2017, champion: 'Lewis Hamilton', firstTeam: 'Mercedes', firstPoints: 363, secondTeam: 'Ferrari', secondPoints: 317, gap: 46 },
    { year: 2018, champion: 'Lewis Hamilton', firstTeam: 'Mercedes', firstPoints: 408, secondTeam: 'Ferrari', secondPoints: 320, gap: 88 },
    { year: 2019, champion: 'Lewis Hamilton', firstTeam: 'Mercedes', firstPoints: 413, secondTeam: 'Mercedes', secondPoints: 326, gap: 87 },
    { year: 2020, champion: 'Lewis Hamilton', firstTeam: 'Mercedes', firstPoints: 347, secondTeam: 'Mercedes', secondPoints: 223, gap: 124 },
    { year: 2021, champion: 'Max Verstappen', firstTeam: 'Red Bull', firstPoints: 395.5, secondTeam: 'Mercedes', secondPoints: 387.5, gap: 8 },
    { year: 2022, champion: 'Max Verstappen', firstTeam: 'Red Bull', firstPoints: 454, secondTeam: 'Ferrari', secondPoints: 308, gap: 146 },
    { year: 2023, champion: 'Max Verstappen', firstTeam: 'Red Bull', firstPoints: 575, secondTeam: 'Red Bull Racing Honda RBPT', secondPoints: 285, gap: 290 },
    { year: 2024, champion: 'Max Verstappen', firstTeam: 'Red Bull', firstPoints: 437, secondTeam: 'McLaren Mercedes', secondPoints: 374, gap: 63 },
    { year: 2025, champion: 'Lando Norris', firstTeam: 'McLaren', firstPoints: 423, secondTeam: 'Red Bull Racing', secondPoints: 421, gap: 2 }
  ];

  var BUDGET_DATA = [
    { teamId: 'mercedes', team: 'Mercedes', year: 2015, budgetM: 527.6, category: 'Top 3', points: 703, costPerPointM: 0.75 },
    { teamId: 'ferrari', team: 'Ferrari', year: 2015, budgetM: 474.7, category: 'Top 3', points: 428, costPerPointM: 1.11 },
    { teamId: 'williams', team: 'Williams', year: 2015, budgetM: 217.7, category: 'Zona Media', points: 257, costPerPointM: 0.85 },
    { teamId: 'redbull', team: 'Red Bull', year: 2015, budgetM: 532.5, category: 'Top 3', points: 187, costPerPointM: 2.85 },
    { teamId: 'astonmartin', team: 'Aston Martin (Force India)', year: 2015, budgetM: 147.3, category: 'Zona Media', points: 136, costPerPointM: 1.08 },
    { teamId: 'alpine', team: 'Alpine (Lotus/Renault)', year: 2015, budgetM: 149.8, category: 'Zona Baja', points: 78, costPerPointM: 1.92 },
    { teamId: 'racingbulls', team: 'AlphaTauri (Toro Rosso)', year: 2015, budgetM: 156.1, category: 'Zona Baja', points: 67, costPerPointM: 2.33 },
    { teamId: 'sauber', team: 'Alfa Romeo (Sauber)', year: 2015, budgetM: 117.2, category: 'Zona Baja', points: 36, costPerPointM: 3.26 },
    { teamId: 'mclaren', team: 'McLaren', year: 2015, budgetM: 528.3, category: 'Zona Baja', points: 27, costPerPointM: 19.57 },
    { teamId: 'mercedes', team: 'Mercedes', year: 2016, budgetM: 352.0, category: 'Top 3', points: 765, costPerPointM: 0.46 },
    { teamId: 'redbull', team: 'Red Bull', year: 2016, budgetM: 286.2, category: 'Top 3', points: 468, costPerPointM: 0.61 },
    { teamId: 'ferrari', team: 'Ferrari', year: 2016, budgetM: 483.3, category: 'Top 3', points: 398, costPerPointM: 1.21 },
    { teamId: 'astonmartin', team: 'Aston Martin (Force India)', year: 2016, budgetM: 119.2, category: 'Zona Media', points: 173, costPerPointM: 0.69 },
    { teamId: 'williams', team: 'Williams', year: 2016, budgetM: 139.6, category: 'Zona Media', points: 138, costPerPointM: 1.01 },
    { teamId: 'mclaren', team: 'McLaren', year: 2016, budgetM: 246.4, category: 'Zona Media', points: 76, costPerPointM: 3.24 },
    { teamId: 'racingbulls', team: 'AlphaTauri (Toro Rosso)', year: 2016, budgetM: 132.8, category: 'Zona Baja', points: 63, costPerPointM: 2.11 },
    { teamId: 'haas', team: 'Haas', year: 2016, budgetM: 117.0, category: 'Zona Baja', points: 29, costPerPointM: 4.03 },
    { teamId: 'alpine', team: 'Alpine (Renault)', year: 2016, budgetM: 199.8, category: 'Zona Baja', points: 8, costPerPointM: 24.98 },
    { teamId: 'sauber', team: 'Alfa Romeo (Sauber)', year: 2016, budgetM: 126.0, category: 'Zona Baja', points: 2, costPerPointM: 63.0 },
    { teamId: 'mercedes', team: 'Mercedes', year: 2017, budgetM: 352.1, category: 'Top 3', points: 668, costPerPointM: 0.53 },
    { teamId: 'ferrari', team: 'Ferrari', year: 2017, budgetM: 295.3, category: 'Top 3', points: 522, costPerPointM: 0.57 },
    { teamId: 'redbull', team: 'Red Bull', year: 2017, budgetM: 284.0, category: 'Top 3', points: 368, costPerPointM: 0.77 },
    { teamId: 'astonmartin', team: 'Aston Martin (Force India)', year: 2017, budgetM: 117.0, category: 'Zona Media', points: 187, costPerPointM: 0.63 },
    { teamId: 'williams', team: 'Williams', year: 2017, budgetM: 136.3, category: 'Zona Media', points: 83, costPerPointM: 1.64 },
    { teamId: 'alpine', team: 'Alpine (Renault)', year: 2017, budgetM: 195.4, category: 'Zona Media', points: 57, costPerPointM: 3.43 },
    { teamId: 'racingbulls', team: 'AlphaTauri (Toro Rosso)', year: 2017, budgetM: 130.6, category: 'Zona Baja', points: 53, costPerPointM: 2.46 },
    { teamId: 'haas', team: 'Haas', year: 2017, budgetM: 130.6, category: 'Zona Baja', points: 47, costPerPointM: 2.78 },
    { teamId: 'mclaren', team: 'McLaren', year: 2017, budgetM: 240.8, category: 'Zona Baja', points: 30, costPerPointM: 8.03 },
    { teamId: 'sauber', team: 'Alfa Romeo (Sauber)', year: 2017, budgetM: 123.8, category: 'Zona Baja', points: 5, costPerPointM: 24.76 },
    { teamId: 'mercedes', team: 'Mercedes', year: 2018, budgetM: 400.0, category: 'Top 3', points: 655, costPerPointM: 0.61 },
    { teamId: 'ferrari', team: 'Ferrari', year: 2018, budgetM: 410.0, category: 'Top 3', points: 571, costPerPointM: 0.72 },
    { teamId: 'redbull', team: 'Red Bull', year: 2018, budgetM: 310.0, category: 'Top 3', points: 419, costPerPointM: 0.74 },
    { teamId: 'alpine', team: 'Alpine (Renault)', year: 2018, budgetM: 190.0, category: 'Zona Media', points: 122, costPerPointM: 1.56 },
    { teamId: 'haas', team: 'Haas', year: 2018, budgetM: 130.0, category: 'Zona Media', points: 93, costPerPointM: 1.40 },
    { teamId: 'mclaren', team: 'McLaren', year: 2018, budgetM: 220.0, category: 'Zona Media', points: 62, costPerPointM: 3.55 },
    { teamId: 'astonmartin', team: 'Aston Martin (Racing Point)', year: 2018, budgetM: 120.0, category: 'Zona Baja', points: 52, costPerPointM: 2.31 },
    { teamId: 'sauber', team: 'Alfa Romeo (Sauber)', year: 2018, budgetM: 135.0, category: 'Zona Baja', points: 48, costPerPointM: 2.81 },
    { teamId: 'racingbulls', team: 'AlphaTauri (Toro Rosso)', year: 2018, budgetM: 150.0, category: 'Zona Baja', points: 33, costPerPointM: 4.55 },
    { teamId: 'williams', team: 'Williams', year: 2018, budgetM: 150.0, category: 'Zona Baja', points: 7, costPerPointM: 21.43 },
    { teamId: 'mercedes', team: 'Mercedes', year: 2019, budgetM: 484.0, category: 'Top 3', points: 739, costPerPointM: 0.65 },
    { teamId: 'ferrari', team: 'Ferrari', year: 2019, budgetM: 463.0, category: 'Top 3', points: 504, costPerPointM: 0.92 },
    { teamId: 'redbull', team: 'Red Bull', year: 2019, budgetM: 445.0, category: 'Top 3', points: 417, costPerPointM: 1.07 },
    { teamId: 'mclaren', team: 'McLaren', year: 2019, budgetM: 269.0, category: 'Zona Media', points: 145, costPerPointM: 1.86 },
    { teamId: 'alpine', team: 'Alpine (Renault)', year: 2019, budgetM: 272.0, category: 'Zona Media', points: 91, costPerPointM: 2.99 },
    { teamId: 'racingbulls', team: 'AlphaTauri (Toro Rosso)', year: 2019, budgetM: 138.0, category: 'Zona Media', points: 85, costPerPointM: 1.62 },
    { teamId: 'astonmartin', team: 'Aston Martin (Racing Point)', year: 2019, budgetM: 188.0, category: 'Zona Baja', points: 73, costPerPointM: 2.58 },
    { teamId: 'sauber', team: 'Alfa Romeo (Sauber)', year: 2019, budgetM: 132.0, category: 'Zona Baja', points: 43, costPerPointM: 3.07 },
    { teamId: 'haas', team: 'Haas', year: 2019, budgetM: 173.0, category: 'Zona Baja', points: 28, costPerPointM: 6.18 },
    { teamId: 'williams', team: 'Williams', year: 2019, budgetM: 141.0, category: 'Zona Baja', points: 1, costPerPointM: 141.00 }
  ];

  var GRID_TEAMS = [
    { id: 'ferrari', name: 'Ferrari', officialName: 'Scuderia Ferrari', color: '#E21E20', base: 'Maranello, Italia', titles: 16, fact: 'Única escudería presente en todas las temporadas desde 1950 y máxima campeona histórica de Constructores (16 coronas).' },
    { id: 'mercedes', name: 'Mercedes', officialName: 'Mercedes-AMG Petronas', color: '#00D2BE', base: 'Brackley, Reino Unido', titles: 8, fact: 'Protagonizó la racha más dominante de Constructores en la historia: 8 títulos consecutivos entre 2014 y 2021.' },
    { id: 'redbull', name: 'Red Bull Racing', officialName: 'Oracle Red Bull Racing', color: '#1E41FF', base: 'Milton Keynes, Reino Unido', titles: 6, fact: 'Logró 6 títulos de Constructores en el siglo XXI y firmó en 2023 el mayor porcentaje de victorias de un piloto (86,4%).' },
    { id: 'mclaren', name: 'McLaren', officialName: 'McLaren Formula 1 Team', color: '#FF8000', base: 'Woking, Reino Unido', titles: 10, fact: 'Segunda escudería con más títulos históricos tras reconquistar el Mundial de Constructores en 2024 y 2025.' },
    { id: 'astonmartin', name: 'Aston Martin', officialName: 'Aston Martin Aramco', color: '#006F62', base: 'Silverstone, Reino Unido', titles: 0, fact: 'Como Force India en 2016–2017 brilló por su eficiencia presupuestaria: solo $0,63M USD por punto en 2017.' },
    { id: 'alpine', name: 'Alpine', officialName: 'BWT Alpine F1 Team', color: '#0090FF', base: 'Enstone, Reino Unido', titles: 2, fact: 'Heredera de la estructura de Renault, que rompió la hegemonía de Ferrari en 2005 y 2006 con Fernando Alonso.' },
    { id: 'williams', name: 'Williams', officialName: 'Williams Racing', color: '#005AFF', base: 'Grove, Reino Unido', titles: 9, fact: 'Tercera fuerza histórica con 9 títulos de Constructores, aunque sin coronas desde 1997 frente al auge de los mega-presupuestos.' },
    { id: 'haas', name: 'Haas', officialName: 'MoneyGram Haas F1 Team', color: '#B6BABD', base: 'Kannapolis, EE. UU.', titles: 0, fact: 'Debutó en 2016 como el equipo con menor presupuesto de la grilla ($117M USD), demostrando el reto financiero de la zona media.' },
    { id: 'sauber', name: 'Kick Sauber / Audi', officialName: 'Stake F1 Team Kick Sauber / Audi', color: '#52E252', base: 'Hinwil, Suiza', titles: 0, fact: 'Histórica escudería independiente suiza que en 2026 inicia su transformación oficial en equipo de fábrica Audi.' },
    { id: 'racingbulls', name: 'Racing Bulls', officialName: 'Visa Cash App Racing Bulls', color: '#3671C6', base: 'Faenza, Italia', titles: 0, fact: 'Cantera italiana (antes Toro Rosso y AlphaTauri) donde debutaron campeones como Sebastian Vettel y Max Verstappen.' }
  ];

  /* ------------------------------------------------------------------------
     3. APERTURA + SCROLL PROGRESS + TELEMETRÍA LATERAL
     ------------------------------------------------------------------------ */
  function forceUnlockScroll() {
    document.documentElement.style.setProperty('overflow-x', 'hidden');
    document.documentElement.style.setProperty('overflow-y', 'auto', 'important');
    document.documentElement.style.setProperty('height', 'auto', 'important');
    if (document.body) {
      document.body.style.setProperty('overflow-x', 'hidden');
      document.body.style.setProperty('overflow-y', 'auto', 'important');
      document.body.style.setProperty('height', 'auto', 'important');
    }
  }

  forceUnlockScroll();

  var introOverlay = document.getElementById('intro-overlay');
  var introCarSlot = document.getElementById('intro-car-slot');
  if (introCarSlot) introCarSlot.innerHTML = createCarSvg('#E21E20', '#FDFDFD', false);

  function closeIntro() {
    globalRestoreScrollAndHideIntro();
    var overlay = introOverlay || document.getElementById('intro-overlay');
    if (!overlay) return;
    overlay.classList.add('is-hidden');
    overlay.style.setProperty('pointer-events', 'none', 'important');
    overlay.style.setProperty('display', 'none', 'important');
    setTimeout(function () {
      if (overlay && overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      globalRestoreScrollAndHideIntro();
    }, 350);
  }

  // Temporizador de seguridad de 3.8s para forzar display: none, pointer-events: none y restaurar el scroll
  var safetyIntroTimer = setTimeout(closeIntro, 3800);

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    clearTimeout(safetyIntroTimer);
    closeIntro();
  } else {
    var introTimer = setTimeout(closeIntro, 3450);
    var skipBtn = document.getElementById('intro-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        clearTimeout(introTimer);
        clearTimeout(safetyIntroTimer);
        closeIntro();
      });
    }
  }

  var progressBar = document.getElementById('scroll-progress-bar');
  var scrollTicking = false;
  window.addEventListener('scroll', function () {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      var scrollTop = window.scrollY || window.pageYOffset || 0;
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docH > 0 ? Math.min(100, Math.max(0, (scrollTop / docH) * 100)) : 0;
      if (progressBar) progressBar.style.width = pct + '%';
      scrollTicking = false;
    });
  }, { passive: true });

  var NAV_BLOCKS = [
    { id: 'portada', label: 'Portada' },
    { id: 'constructores', label: 'Líderes' },
    { id: 'guia-f1', label: 'Guía F1' },
    { id: 'sabias-que-1', label: '¿Sabías qué? 1' },
    { id: 'porcentaje-victorias', label: '% Victorias' },
    { id: 'sabias-que-2', label: '¿Sabías qué? 2' },
    { id: 'primero-vs-segundo', label: '1° vs 2° Lugar' },
    { id: 'sabias-que-3', label: '¿Sabías qué? 3' },
    { id: 'presupuestos', label: 'Costo por Punto' },
    { id: 'evolucion-monoplaza', label: 'Evolución 18–26' },
    { id: 'diccionario-velocidad', label: 'Diccionario' },
    { id: 'excepciones-dominio', label: 'Excepciones' },
    { id: 'entonces-todos-pueden-ganar', label: '¿Todos ganan?' },
    { id: 'tu-escuderia', label: 'Tu Escudería' },
    { id: 'semaforo-final', label: 'Largada F1' },
    { id: 'footer', label: 'Metodología' }
  ];

  var telemetryNav = document.getElementById('telemetry-nav');
  if (telemetryNav) {
    NAV_BLOCKS.forEach(function (blk, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'telemetry-btn' + (index === 0 ? ' is-active' : '');
      btn.setAttribute('data-target', blk.id);
      btn.setAttribute('aria-label', 'Ir a ' + blk.label);
      btn.innerHTML = '<span class="telemetry-label">' + blk.label + '</span><span class="telemetry-dot"></span>';
      btn.addEventListener('click', function () {
        var el = document.getElementById(blk.id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      telemetryNav.appendChild(btn);
    });

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        var visible = entries.filter(function (e) { return e.isIntersecting; })
          .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        if (visible.length > 0) {
          var activeId = visible[0].target.id;
          telemetryNav.querySelectorAll('.telemetry-btn').forEach(function (b) {
            b.classList.toggle('is-active', b.getAttribute('data-target') === activeId);
          });
        }
      }, { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] });

      NAV_BLOCKS.forEach(function (blk) {
        var el = document.getElementById(blk.id);
        if (el) observer.observe(el);
      });
    }
  }

  var startBtn = document.getElementById('btn-start');
  if (startBtn) {
    startBtn.addEventListener('click', function () {
      var el = document.getElementById('constructores');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    });
  }

  var topBtn = document.getElementById('btn-top');
  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     5. GUÍA RÁPIDA DESPLEGABLE (PARTE 2)
     ------------------------------------------------------------------------ */
  var guideTrigger = document.getElementById('guide-trigger');
  var guidePanel = document.getElementById('guide-panel');
  if (guideTrigger && guidePanel) {
    guideTrigger.addEventListener('click', function () {
      var open = guideTrigger.getAttribute('aria-expanded') === 'true';
      guideTrigger.setAttribute('aria-expanded', String(!open));
      guidePanel.classList.toggle('is-open', !open);
    });
  }

  /* ------------------------------------------------------------------------
     6. GRÁFICO 1: TROFEOS EXPANDIBLES POR ESCUDERÍA (2000–2025)
     ------------------------------------------------------------------------ */
  var trophyRoot = document.getElementById('teams-trophies');
  var toggleAllCupsBtn = document.getElementById('btn-toggle-all-cups');
  var cupSvgMarkup =
    '<svg viewBox="0 0 64 70" aria-hidden="true">' +
    '<path d="M15 10H5V21C5 34 11 39 22 39M49 10H59V21C59 34 53 39 42 39" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M13 4H51V22C51 36 43 43 36 46V58H45V64H19V58H28V46C21 43 13 36 13 22Z" fill="currentColor"/>' +
    '<rect x="13" y="63" width="38" height="6" rx="1" fill="currentColor"/>' +
    '<path d="M19 10V22Q19 30 25 35" fill="none" stroke="white" opacity=".45" stroke-width="2.5" stroke-linecap="round"/>' +
    '</svg>';

  if (trophyRoot && toggleAllCupsBtn) {
    var trophyRows = [];

    function updateAllCupsBtn() {
      var everyOpen = trophyRows.every(function (row) { return row.classList.contains('active'); });
      toggleAllCupsBtn.textContent = everyOpen ? 'Ocultar todas las copas' : 'Revelar todas las copas';
    }

    teamsChampions.forEach(function (t) {
      var row = document.createElement('div');
      row.className = 'trophy-team';
      row.style.setProperty('--c', t.color);
      row.innerHTML =
        '<button type="button" aria-expanded="false">' +
        '<img class="trophy-symbol" src="' + t.icon + '" alt="" referrerpolicy="no-referrer" onerror="window.__f1LogoFallback && window.__f1LogoFallback(this, \'' + t.shortCode + '\', \'' + t.color + '\')" />' +
        '<div class="trophy-meta">' +
        '<div class="trophy-name">' + t.name + '</div>' +
        '<div class="trophy-details">Ver campeonatos</div>' +
        '</div>' +
        '<span class="trophy-arrow" aria-hidden="true">›</span>' +
        '</button>' +
        '<div class="trophy-cups">' +
        t.years.map(function (yr, idx) {
          return '<div class="trophy-cup" style="--i:' + idx + '">' + cupSvgMarkup + '<span class="tabular-nums">' + yr + '</span></div>';
        }).join('') +
        '</div>';

      var btn = row.querySelector('button');
      var details = row.querySelector('.trophy-details');
      var arrow = row.querySelector('.trophy-arrow');

      row._setOpen = function (on) {
        row.classList.toggle('active', on);
        btn.setAttribute('aria-expanded', String(on));
        details.textContent = on
          ? t.years.length + (t.years.length === 1 ? ' campeonato' : ' campeonatos')
          : 'Ver campeonatos';
        arrow.textContent = on ? '−' : '›';
      };

      btn.addEventListener('click', function () {
        row._setOpen(!row.classList.contains('active'));
        updateAllCupsBtn();
      });

      trophyRows.push(row);
      trophyRoot.appendChild(row);
    });

    toggleAllCupsBtn.addEventListener('click', function () {
      var shouldOpen = !trophyRows.every(function (row) { return row.classList.contains('active'); });
      trophyRows.forEach(function (row) { row._setOpen(shouldOpen); });
      updateAllCupsBtn();
    });
  }

  /* ------------------------------------------------------------------------
     7. GRÁFICO 2: % CARRERAS GANADAS POR EL CAMPEÓN (VEGA-LITE + FALLBACK SVG)
     ------------------------------------------------------------------------ */
  var c2Range = 'decade';
  var c2VegaHost = document.getElementById('c2-vega-host');
  var c2Wrap = document.getElementById('c2-svg-wrap');
  var c2Readout = document.getElementById('c2-readout');
  var c2VegaView = null;

  function updateC2Readout(d) {
    if (!c2Readout || !d) return;
    c2Readout.innerHTML =
      '<div class="readout-main">' +
      '<div class="readout-kicker">Temporada ' + d.season + ' · ' + d.team + '</div>' +
      '<div class="readout-title">' + d.champion + '</div>' +
      '<div class="readout-sub tabular-nums"><strong>' + d.wins + '</strong> victorias de <strong>' + d.totalRaces + '</strong> carreras disputadas · ' + (d.totalRaces - d.wins) + ' ganadas por otros pilotos</div>' +
      '</div>' +
      '<div class="readout-stat tabular-nums">' + d.winPct.toFixed(1).replace('.', ',') + '%</div>';
  }

  function renderChart2FallbackSvg(dataset, peak) {
    if (!c2Wrap) return;
    if (c2VegaHost) c2VegaHost.style.display = 'none';
    c2Wrap.style.display = 'block';

    var W = 680, H = 290, padL = 44, padR = 24, padT = 32, padB = 34;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var xStep = plotW / Math.max(1, dataset.length - 1);

    var pts = dataset.map(function (d, i) {
      var x = padL + i * xStep;
      var y = padT + plotH - (d.winPct / 100) * plotH;
      return { x: x, y: y, d: d };
    });

    var linePath = pts.map(function (p, i) { return (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var areaPath = linePath + ' L' + pts[pts.length - 1].x.toFixed(1) + ',' + (padT + plotH) + ' L' + pts[0].x.toFixed(1) + ',' + (padT + plotH) + ' Z';
    var y50 = padT + plotH * 0.5;

    var gridSvg = [0, 20, 40, 60, 80, 100].map(function (v) {
      var y = padT + plotH - (v / 100) * plotH;
      return (
        '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#D9D9D9" stroke-opacity="0.2" />' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#D9D9D9" font-size="10" font-weight="600">' + v + '%</text>'
      );
    }).join('');

    var peakPt = pts.filter(function (p) { return p.d.season === peak.season; })[0];
    var peakCallout = peakPt ? (
      '<g>' +
      '<line x1="' + peakPt.x.toFixed(1) + '" y1="' + (padT + plotH) + '" x2="' + peakPt.x.toFixed(1) + '" y2="' + peakPt.y.toFixed(1) + '" stroke="#E10600" stroke-dasharray="3 3" stroke-width="1.2"/>' +
      '<rect x="' + Math.min(W - 122, Math.max(padL, peakPt.x - 56)).toFixed(1) + '" y="' + Math.max(4, peakPt.y - 32).toFixed(1) + '" width="112" height="22" fill="#E10600"/>' +
      '<text x="' + Math.min(W - 66, Math.max(padL + 56, peakPt.x)).toFixed(1) + '" y="' + Math.max(19, peakPt.y - 17).toFixed(1) + '" text-anchor="middle" fill="#FDFDFD" font-size="10" font-weight="900">MÁX. ' + peak.winPct.toFixed(1).replace('.', ',') + '% (' + peak.season + ')</text>' +
      '</g>'
    ) : '';

    var dotsSvg = pts.map(function (p, idx) {
      var showLabel = dataset.length <= 12 || idx % 3 === 0 || p.d.season === 2025;
      var isPeak = p.d.season === peak.season;
      return (
        '<g class="c2-point" data-idx="' + idx + '" style="cursor:pointer;">' +
        (showLabel ? '<text x="' + p.x.toFixed(1) + '" y="' + (H - 10) + '" text-anchor="middle" fill="#D9D9D9" font-size="10" font-weight="600">' + p.d.season + '</text>' : '') +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="14" fill="transparent"/>' +
        '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' + (isPeak ? 6 : 4.2) + '" fill="' + (isPeak ? '#FDFDFD' : '#E10600') + '" stroke="#FDFDFD" stroke-width="1.6"/>' +
        '</g>'
      );
    }).join('');

    c2Wrap.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Gráfico de porcentaje de carreras ganadas por el campeón">' +
      '<defs><linearGradient id="c2Grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E10600" stop-opacity="0.58"/><stop offset="100%" stop-color="#E10600" stop-opacity="0.03"/></linearGradient></defs>' +
      gridSvg +
      '<line x1="' + padL + '" y1="' + y50.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y50.toFixed(1) + '" stroke="#005AFF" stroke-dasharray="6 4" stroke-width="1.5"/>' +
      '<path d="' + areaPath + '" fill="url(#c2Grad)"/>' +
      '<path d="' + linePath + '" fill="none" stroke="#E10600" stroke-width="3" stroke-linejoin="round"/>' +
      peakCallout +
      dotsSvg +
      '</svg>';

    c2Wrap.querySelectorAll('.c2-point').forEach(function (g) {
      var idx = Number(g.getAttribute('data-idx'));
      g.addEventListener('mouseenter', function () { updateC2Readout(dataset[idx]); });
      g.addEventListener('click', function () { updateC2Readout(dataset[idx]); });
    });
  }

  function renderChart2() {
    var dataset = c2Range === 'decade'
      ? CHAMPION_WIN_DATA.filter(function (d) { return d.season >= 2016; })
      : CHAMPION_WIN_DATA;

    var peak = dataset.reduce(function (a, b) { return b.winPct > a.winPct ? b : a; }, dataset[0]);
    updateC2Readout(peak);

    if (c2VegaView && typeof c2VegaView.finalize === 'function') {
      try { c2VegaView.finalize(); } catch (_) {}
      c2VegaView = null;
    }

    if (c2VegaHost && typeof window.vegaEmbed === 'function') {
      c2VegaHost.style.display = 'block';
      if (c2Wrap) c2Wrap.style.display = 'none';

      var vegaRows = dataset.map(function (d) {
        return {
          temporada: d.season,
          campeon: d.champion,
          escuderia: d.team,
          victorias: d.wins,
          carreras: d.totalRaces,
          porcentaje: Number(d.winPct.toFixed(2))
        };
      });

      var spec = {
        $schema: 'https://vega.github.io/schema/vega-lite/v5.20.1.json',
        background: '#0A0A0A',
        width: 'container',
        height: 295,
        padding: { top: 18, right: 16, bottom: 10, left: 8 },
        config: {
          view: { stroke: null },
          axis: {
            domain: false,
            grid: true,
            gridColor: '#262626',
            gridDash: [3, 4],
            labelColor: '#D9D9D9',
            titleColor: '#D9D9D9',
            ticks: false,
            labelFont: 'Inter, system-ui, sans-serif',
            titleFont: 'Inter, system-ui, sans-serif'
          },
          tooltip: { theme: 'dark' }
        },
        datasets: {
          ref50: [{ porcentaje: 50 }],
          seasons: vegaRows
        },
        layer: [
          {
            data: { name: 'ref50' },
            mark: { type: 'rule', color: '#005AFF', strokeDash: [6, 5], strokeWidth: 1.8 },
            encoding: { y: { field: 'porcentaje', type: 'quantitative' } }
          },
          {
            data: { name: 'seasons' },
            mark: {
              type: 'area',
              line: { color: '#E10600', strokeWidth: 3 },
              color: {
                x1: 1, y1: 1, x2: 1, y2: 0,
                gradient: 'linear',
                stops: [
                  { offset: 0, color: 'rgba(225,6,0,0.03)' },
                  { offset: 1, color: 'rgba(225,6,0,0.45)' }
                ]
              }
            },
            encoding: {
              x: {
                field: 'temporada',
                type: 'ordinal',
                title: 'Temporada',
                sort: vegaRows.map(function (r) { return r.temporada; }),
                axis: { labelAngle: c2Range === 'all' ? -45 : 0, labelPadding: 8 }
              },
              y: {
                field: 'porcentaje',
                type: 'quantitative',
                title: 'Victorias del campeón (%)',
                scale: { domain: [0, 100] },
                axis: { values: [0, 25, 50, 75, 100], labelExpr: "datum.value + '%'" }
              }
            }
          },
          {
            data: { name: 'seasons' },
            mark: { type: 'circle', color: '#E10600', stroke: '#FDFDFD', strokeWidth: 1.8 },
            params: [
              {
                name: 'seleccion',
                select: { type: 'point', fields: ['temporada'], on: 'click', toggle: true, clear: 'click[event.item == null]' }
              }
            ],
            encoding: {
              size: { condition: { param: 'seleccion', value: 240 }, value: c2Range === 'all' ? 80 : 125 },
              x: { field: 'temporada', type: 'ordinal', sort: vegaRows.map(function (r) { return r.temporada; }) },
              y: { field: 'porcentaje', type: 'quantitative', scale: { domain: [0, 100] } },
              tooltip: [
                { field: 'temporada', title: 'Temporada', type: 'ordinal' },
                { field: 'campeon', title: 'Campeón', type: 'nominal' },
                { field: 'escuderia', title: 'Escudería', type: 'nominal' },
                { field: 'victorias', title: 'Victorias', type: 'quantitative' },
                { field: 'carreras', title: 'Carreras disputadas', type: 'quantitative' },
                { field: 'porcentaje', title: '% de victorias', type: 'quantitative', format: '.2f' }
              ]
            }
          }
        ]
      };

      window.vegaEmbed(c2VegaHost, spec, { actions: false, renderer: 'svg' }).then(function (res) {
        c2VegaView = res.view;
        function pickItem(e, item) {
          var dtm = item && item.datum;
          if (!dtm || typeof dtm.temporada !== 'number') return;
          var match = CHAMPION_WIN_DATA.filter(function (row) { return row.season === dtm.temporada; })[0];
          if (match) updateC2Readout(match);
        }
        res.view.addEventListener('mouseover', pickItem);
        res.view.addEventListener('click', pickItem);
      }).catch(function () {
        renderChart2FallbackSvg(dataset, peak);
      });
      return;
    }

    renderChart2FallbackSvg(dataset, peak);
  }

  document.querySelectorAll('[data-c2-range]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      c2Range = btn.getAttribute('data-c2-range');
      document.querySelectorAll('[data-c2-range]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      renderChart2();
    });
  });
  renderChart2();

  /* ------------------------------------------------------------------------
     8. GRÁFICO 3: 1° VS 2° LUGAR (SVG BARRAS AGRUPADAS INTERACTIVO)
     ------------------------------------------------------------------------ */
  var c3Filter = 'all';
  var c3Wrap = document.getElementById('c3-svg-wrap');
  var c3Readout = document.getElementById('c3-readout');

  function updateC3Readout(d) {
    if (!c3Readout || !d) return;
    c3Readout.innerHTML =
      '<div class="readout-main">' +
      '<div class="readout-kicker">Temporada ' + d.year + '</div>' +
      '<div class="readout-title">1° ' + d.champion + ' (' + d.firstTeam + ' · ' + d.firstPoints + ' pts)</div>' +
      '<div class="readout-sub tabular-nums">2° Subcampeón: <strong>' + d.secondTeam + '</strong> · <strong>' + d.secondPoints + ' pts</strong></div>' +
      '</div>' +
      '<div class="readout-stat tabular-nums">+' + d.gap + ' pts</div>';
  }

  function renderChart3() {
    if (!c3Wrap) return;
    var dataset = FIRST_VS_SECOND_DATA.filter(function (d) {
      if (c3Filter === 'close') return d.gap <= 15;
      if (c3Filter === 'blowout') return d.gap >= 65;
      return true;
    });

    updateC3Readout(dataset[dataset.length - 1] || FIRST_VS_SECOND_DATA[23]);

    var W = 720, H = 300, padL = 42, padR = 16, padT = 20, padB = 46;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var maxPts = 600;
    var groupW = plotW / dataset.length;
    var barW = Math.max(4, Math.min(18, groupW * 0.36));
    var dense = dataset.length > 14;

    var gridSvg = [0, 150, 300, 450, 600].map(function (v) {
      var y = padT + plotH - (v / maxPts) * plotH;
      return (
        '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#D9D9D9" stroke-opacity="0.2" />' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#D9D9D9" font-size="10" font-weight="600">' + v + '</text>'
      );
    }).join('');

    var barsSvg = dataset.map(function (d, idx) {
      var cx = padL + idx * groupW + groupW / 2;
      var h1 = (d.firstPoints / maxPts) * plotH;
      var h2 = (d.secondPoints / maxPts) * plotH;
      var y1 = padT + plotH - h1;
      var y2 = padT + plotH - h2;
      var labelY = H - (dense ? 14 : 18);
      var yearLabel = dense
        ? '<text x="' + cx.toFixed(1) + '" y="' + labelY + '" text-anchor="end" fill="#D9D9D9" font-size="8.8" font-weight="700" transform="rotate(-42 ' + cx.toFixed(1) + ' ' + labelY + ')">' + d.year + '</text>'
        : '<text x="' + cx.toFixed(1) + '" y="' + labelY + '" text-anchor="middle" fill="#D9D9D9" font-size="10.5" font-weight="700">' + d.year + '</text>';

      return (
        '<g class="c3-group" data-idx="' + idx + '" style="cursor:pointer;">' +
        '<rect x="' + (cx - groupW / 2).toFixed(1) + '" y="' + padT + '" width="' + groupW.toFixed(1) + '" height="' + plotH + '" fill="transparent"/>' +
        '<rect x="' + (cx - barW - 1).toFixed(1) + '" y="' + y1.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h1.toFixed(1) + '" fill="#E10600"/>' +
        '<rect x="' + (cx + 1).toFixed(1) + '" y="' + y2.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h2.toFixed(1) + '" fill="#D9D9D9"/>' +
        yearLabel +
        '</g>'
      );
    }).join('');

    c3Wrap.innerHTML =
      '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Comparación de puntos entre primer y segundo lugar">' +
      gridSvg +
      barsSvg +
      '</svg>';

    c3Wrap.querySelectorAll('.c3-group').forEach(function (g) {
      var idx = Number(g.getAttribute('data-idx'));
      g.addEventListener('mouseenter', function () { updateC3Readout(dataset[idx]); });
      g.addEventListener('click', function () { updateC3Readout(dataset[idx]); });
    });
  }

  document.querySelectorAll('[data-c3-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      c3Filter = btn.getAttribute('data-c3-filter');
      document.querySelectorAll('[data-c3-filter]').forEach(function (b) {
        b.classList.remove('is-active', 'is-active-blue');
      });
      btn.classList.add(c3Filter === 'close' ? 'is-active-blue' : 'is-active');
      renderChart3();
    });
  });
  renderChart3();

  /* ------------------------------------------------------------------------
     9. GRÁFICO 4: PRESUPUESTOS 2015–2019 (PARTE 9)
     ------------------------------------------------------------------------ */
  var c4Year = 2019;
  var c4Metric = 'costPerPoint';
  var c4YearsEl = document.getElementById('c4-years');
  var c4BarsEl = document.getElementById('c4-bars');
  var c4TitleEl = document.getElementById('c4-title');
  var c4SubEl = document.getElementById('c4-subtitle');
  var c4Readout = document.getElementById('c4-readout');

  function updateC4Readout(rec) {
    if (!c4Readout || !rec) return;
    c4Readout.innerHTML =
      '<div class="readout-main">' +
      '<div class="readout-kicker">' + rec.team + ' · ' + rec.year + ' (' + rec.category + ')</div>' +
      '<div class="readout-sub tabular-nums">Presupuesto: <strong>$' + rec.budgetM.toFixed(1) + 'M USD</strong> · Puntos FIA: <strong>' + rec.points + ' pts</strong></div>' +
      '</div>' +
      '<div class="readout-stat tabular-nums">$' + rec.costPerPointM.toFixed(2) + 'M <span style="display:block;font-size:11px;color:#D9D9D9;font-weight:600;">por punto</span></div>';
  }

  function renderChart4() {
    if (!c4BarsEl || !c4YearsEl) return;

    c4TitleEl.textContent = c4Metric === 'budget'
      ? 'Presupuesto Anual Estimado (' + c4Year + ')'
      : 'Eficiencia: Costo por Punto (' + c4Year + ')';
    c4SubEl.textContent = c4Metric === 'budget'
      ? 'Millones de dólares estadounidenses (USD M)'
      : 'Millones de USD invertidos por cada punto FIA obtenido';

    c4YearsEl.innerHTML = '<span style="font-size:12px;font-weight:700;text-transform:uppercase;color:#D9D9D9;margin-right:6px;">Temporada:</span>';
    [2015, 2016, 2017, 2018, 2019].forEach(function (yr) {
      var yBtn = document.createElement('button');
      yBtn.type = 'button';
      yBtn.className = 'year-btn tabular-nums' + (yr === c4Year ? ' is-active' : '');
      yBtn.textContent = String(yr);
      yBtn.addEventListener('click', function () {
        c4Year = yr;
        renderChart4();
      });
      c4YearsEl.appendChild(yBtn);
    });

    var rows = BUDGET_DATA.filter(function (r) { return r.year === c4Year; }).sort(function (a, b) {
      return c4Metric === 'budget' ? b.budgetM - a.budgetM : b.costPerPointM - a.costPerPointM;
    });

    var maxVal = c4Metric === 'budget' ? 550 : Math.max.apply(null, rows.map(function (r) { return r.costPerPointM; }).concat([25]));

    c4BarsEl.innerHTML = '';
    rows.forEach(function (rec, idx) {
      var val = c4Metric === 'budget' ? rec.budgetM : rec.costPerPointM;
      var widthPct = Math.max(2, (val / maxVal) * 100);
      var fillClass = rec.category === 'Top 3' ? 'hbar-fill' : rec.category === 'Zona Media' ? 'hbar-fill is-blue' : 'hbar-fill is-gray';

      var row = document.createElement('button');
      row.type = 'button';
      row.className = 'hbar-row' + (idx === 0 ? ' is-selected' : '');
      row.innerHTML =
        '<span class="hbar-label"><span class="hbar-logo">' + getTeamLogoSvg(rec.teamId) + '</span><span class="hbar-name">' + rec.team + '</span></span>' +
        '<span class="hbar-track"><span class="' + fillClass + '" style="width:' + widthPct + '%"></span></span>' +
        '<span class="hbar-value tabular-nums">' + (c4Metric === 'budget' ? '$' + rec.budgetM.toFixed(0) + 'M' : '$' + rec.costPerPointM.toFixed(2) + 'M') + '</span>';

      function pick() {
        c4BarsEl.querySelectorAll('.hbar-row').forEach(function (r) { r.classList.remove('is-selected'); });
        row.classList.add('is-selected');
        updateC4Readout(rec);
      }
      row.addEventListener('mouseenter', pick);
      row.addEventListener('focus', pick);
      row.addEventListener('click', pick);
      c4BarsEl.appendChild(row);
    });

    if (rows.length > 0) updateC4Readout(rows[0]);
  }

  document.querySelectorAll('[data-c4-metric]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      c4Metric = btn.getAttribute('data-c4-metric');
      document.querySelectorAll('[data-c4-metric]').forEach(function (b) {
        b.classList.remove('is-active', 'is-active-blue');
      });
      btn.classList.add(c4Metric === 'costPerPoint' ? 'is-active-blue' : 'is-active');
      renderChart4();
    });
  });
  renderChart4();

  var BUDGET_CAP_TIMELINE = [
    {
      period: '2015–2019',
      capM: 532,
      label: 'Era de gasto libre (sin tope)',
      detail: 'Los tres gigantes (Mercedes, Ferrari y Red Bull) superaron los $400M–$532M USD anuales, triplicando a la zona media.',
      accent: '#E10600'
    },
    {
      period: '2021',
      capM: 145,
      label: 'Estreno del Budget Cap FIA',
      detail: 'Primer techo oficial de costos operativos en $145M USD para contener la brecha tecnológica y financiera.',
      accent: '#005AFF'
    },
    {
      period: '2022',
      capM: 140,
      label: 'Ajuste reglamentario',
      detail: 'Reducción del límite base a $140M USD coincidiendo con el nuevo reglamento de efecto suelo.',
      accent: '#005AFF'
    },
    {
      period: '2023–2025',
      capM: 135,
      label: 'Consolidación low cost ($135M base)',
      detail: 'Techo base de $135M USD (con ajustes por calendario e inflación), excluyendo salarios de pilotos y ejecutivos top.',
      accent: '#D9D9D9'
    }
  ];

  var budgetCapBtn = document.getElementById('btn-budget-cap');
  var budgetCapDrawer = document.getElementById('budget-cap-drawer');
  var budgetCapArrow = document.getElementById('budget-cap-arrow');

  if (budgetCapBtn && budgetCapDrawer) {
    budgetCapDrawer.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;padding-bottom:10px;border-bottom:1px solid rgba(217,217,217,0.16);">' +
      '<span style="font-size:11px;font-weight:900;text-transform:uppercase;letter-spacing:0.14em;color:#7AA8FF;">Evolución antes y después del Budget Cap FIA (2021+)</span>' +
      '<span style="font-size:11px;color:rgba(217,217,217,0.75);">Cifras base en millones de USD</span>' +
      '</div>' +
      BUDGET_CAP_TIMELINE.map(function (st) {
        var pct = Math.min(100, (st.capM / 550) * 100).toFixed(1);
        return (
          '<div class="cap-stage">' +
          '<div class="cap-stage-head">' +
          '<span style="color:#FDFDFD;">' + st.period + ' · ' + st.label + '</span>' +
          '<span class="tabular-nums" style="color:' + st.accent + ';">$' + st.capM + 'M USD</span>' +
          '</div>' +
          '<div class="cap-stage-track"><div class="cap-stage-fill" style="width:' + pct + '%;background:' + st.accent + ';"></div></div>' +
          '<p class="cap-stage-desc">' + st.detail + '</p>' +
          '</div>'
        );
      }).join('');

    budgetCapBtn.addEventListener('click', function () {
      var isOpen = budgetCapBtn.getAttribute('aria-expanded') === 'true';
      budgetCapBtn.setAttribute('aria-expanded', String(!isOpen));
      budgetCapDrawer.hidden = isOpen;
      if (budgetCapArrow) budgetCapArrow.textContent = isOpen ? 'Ver comparativa +' : 'Cerrar −';
    });
  }

  /* ------------------------------------------------------------------------
     9B. EVOLUCIÓN DE LA CARROCERÍA (2018–2026) · VISOR FOTOGRÁFICO HD
     ------------------------------------------------------------------------ */
  var carEvoMount = document.getElementById('car-evo-mount');
  if (carEvoMount) {
    var CAR_MILESTONES = [
      {
        year: 2018,
        eraTag: 'Halo debutante',
        modelCaption: 'Ferrari SF71H · Gran Premio de Austria 2018',
        estimatedCost: '~$7.0M USD',
        photoUrl: './assets/img/evo-2018.jpg',
        photoAlt: 'Monoplaza Ferrari SF71H de la temporada 2018 en pista durante el Gran Premio de Austria',
        powerLabel: 'V6 1.6L Turbo Híbrido · ~980 CV (80% ICE / 20% MGU)',
        minWeight: '733 kg',
        width: '2.000 mm',
        tyres: 'Pirelli 13" anchos',
        hotspots: [
          {
            code: '01',
            zone: 'Alerón delantero / ala delta',
            xPct: 24,
            yPct: 68,
            detail: 'Cascadas laterales complejas con hasta siete planos para generar vórtices Y250 que desvían la estela fuera de las ruedas; cada conjunto superaba los $180K USD.'
          },
          {
            code: '02',
            zone: 'Halo',
            xPct: 50,
            yPct: 40,
            detail: 'Estreno obligatorio del arco de titanio grado 5 integrado al monocasco, capaz de soportar 125 kN de carga vertical protegiendo la cabina abierta.'
          },
          {
            code: '03',
            zone: 'Pontones',
            xPct: 57,
            yPct: 56,
            detail: 'Tomas de refrigeración elevadas y compactas flanqueadas por bargeboards multielemento encargados de ordenar el aire hacia la zona trasera.'
          },
          {
            code: '04',
            zone: 'Fondo plano / efecto suelo',
            xPct: 48,
            yPct: 75,
            detail: 'Piso plano escalonado con ranuras longitudinales en el borde externo para sellar aerodinámicamente el flujo bajo el coche sin perder altura libre.'
          },
          {
            code: '05',
            zone: 'Neumáticos',
            xPct: 33,
            yPct: 71,
            detail: 'Llantas de 13 pulgadas con banda de rodadura ensanchada (305 mm delante / 405 mm detrás) y siete compuestos slick codificados por colores Pirelli.'
          }
        ]
      },
      {
        year: 2020,
        eraTag: 'Carga máxima',
        modelCaption: 'Mercedes-AMG F1 W11 EQ Performance · Test Barcelona 2020',
        estimatedCost: '~$9.5M USD',
        photoUrl: './assets/img/evo-2020.jpg',
        photoAlt: 'Monoplaza Mercedes-AMG F1 W11 de la temporada 2020 en pruebas de pretemporada en Barcelona',
        powerLabel: 'V6 1.6L Turbo Híbrido · +1.020 CV (80% ICE / 20% MGU)',
        minWeight: '746 kg',
        width: '2.000 mm',
        tyres: 'Pirelli 13" alta carga',
        hotspots: [
          {
            code: '01',
            zone: 'Alerón delantero / ala delta',
            xPct: 22,
            yPct: 68,
            detail: 'Cinco planos más limpios (sin cascadas superiores) y endplates esculpidos para empujar aire hacia el exterior (outwash) y reducir turbulencia frontal.'
          },
          {
            code: '02',
            zone: 'Halo',
            xPct: 51,
            yPct: 41,
            detail: 'Carenado aerodinámico de fibra de carbono en torno al arco de titanio y sistema DAS en la dirección de Mercedes para variar la convergencia en recta.'
          },
          {
            code: '03',
            zone: 'Pontones',
            xPct: 59,
            yPct: 55,
            detail: 'Empaquetado extremo tipo «cintura estrecha» acompañado de bargeboards con más de veinte apéndices renovados cada tres carreras sin tope de gasto.'
          },
          {
            code: '04',
            zone: 'Fondo plano / efecto suelo',
            xPct: 49,
            yPct: 76,
            detail: 'Última generación de fondo plano hiper-ranurado antes del recorte de 2021; produjo la mayor carga aerodinámica y velocidad en curva de la historia moderna.'
          },
          {
            code: '05',
            zone: 'Neumáticos',
            xPct: 33,
            yPct: 70,
            detail: 'Neumáticos Pirelli de 13 pulgadas sometidos a fuerzas laterales récord superiores a 5,5G con carcasa reforzada frente a cargas aerodinámicas extremas.'
          }
        ]
      },
      {
        year: 2022,
        eraTag: 'Efecto suelo',
        modelCaption: 'Ferrari F1-75 · Gran Premio de Australia 2022',
        estimatedCost: '~$11.8M USD',
        photoUrl: './assets/img/evo-2022.jpg',
        photoAlt: 'Monoplaza Ferrari F1-75 de la nueva era de efecto suelo en Melbourne 2022',
        powerLabel: 'V6 1.6L Turbo Híbrido E10 · ~1.000 CV (80% ICE / 20% MGU)',
        minWeight: '798 kg',
        width: '2.000 mm',
        tyres: 'Pirelli 18" perfil bajo',
        hotspots: [
          {
            code: '01',
            zone: 'Alerón delantero / ala delta',
            xPct: 24,
            yPct: 68,
            detail: 'Cuatro planos unidos directamente al morro con geometría limpia para evitar aire sucio al coche perseguidor; su costo supera los $250K USD por unidad.'
          },
          {
            code: '02',
            zone: 'Halo',
            xPct: 49,
            yPct: 42,
            detail: 'Célula de supervivencia reforzada (+35% resistencia lateral) integrada al arco Halo de titanio tras las exigencias de impacto de la nueva reglamentación.'
          },
          {
            code: '03',
            zone: 'Pontones',
            xPct: 59,
            yPct: 54,
            detail: 'Desaparición total de los bargeboards y aparición de pontones esculpidos («bañera» en Ferrari) con branquias de refrigeración superior.'
          },
          {
            code: '04',
            zone: 'Fondo plano / efecto suelo',
            xPct: 51,
            yPct: 74,
            detail: 'Regreso de dos grandes túneles Venturi bajo el suelo para succionar el auto al asfalto; dañar un piso completo resta $450K–$600K del Budget Cap.'
          },
          {
            code: '05',
            zone: 'Neumáticos',
            xPct: 34,
            yPct: 67,
            detail: 'Salto histórico de 13 a 18 pulgadas con perfil bajo, deflectores sobre la rueda y tapacubos aerodinámicos estandarizados.'
          }
        ]
      },
      {
        year: 2024,
        eraTag: 'Madurez Cap',
        modelCaption: 'McLaren MCL38 · Temporada Campeonato Constructores 2024',
        estimatedCost: '~$12.8M USD',
        photoUrl: './assets/img/evo-2024.jpg',
        photoAlt: 'Monoplaza McLaren MCL38 de la temporada 2024 con concepto aerodinámico downwash',
        powerLabel: 'V6 1.6L Turbo Híbrido · ~1.000+ CV (80% ICE / 20% MGU)',
        minWeight: '798 kg',
        width: '2.000 mm',
        tyres: 'Pirelli 18" evolución',
        hotspots: [
          {
            code: '01',
            zone: 'Alerón delantero / ala delta',
            xPct: 24,
            yPct: 67,
            detail: 'Elasticidad controlada en los flaps frontales para equilibrar agarre en curva lenta y menor resistencia aerodinámica al superar los 320 km/h.'
          },
          {
            code: '02',
            zone: 'Halo',
            xPct: 49,
            yPct: 41,
            detail: 'Pequeños aletines estabilizadores y retrovisores agrandados integrados al contorno de cabina sin penalizar el flujo hacia la caja de aire.'
          },
          {
            code: '03',
            zone: 'Pontones',
            xPct: 58,
            yPct: 56,
            detail: 'Convergencia de la parrilla hacia entradas tipo «sobrelabio» (overbite) con socavado profundo (undercut) y rampa downwash hacia el difusor.'
          },
          {
            code: '04',
            zone: 'Fondo plano / efecto suelo',
            xPct: 50,
            yPct: 74,
            detail: 'Canales Venturi refinados en CFD para eliminar el rebote (porpoising) y alerones de borde que sellan el piso como faldillas virtuales.'
          },
          {
            code: '05',
            zone: 'Neumáticos',
            xPct: 34,
            yPct: 67,
            detail: 'Compuestos de 18 pulgadas con gestión térmica optimizada frente al tope presupuestario de $135M USD, donde cada juego cuenta en carrera.'
          }
        ]
      },
      {
        year: 2026,
        eraTag: 'Aero Activa',
        modelCaption: 'Ferrari SF-26 · Nueva generación reglamentaria 2026',
        estimatedCost: '~$13.5M USD (est.)',
        photoUrl: './assets/img/evo-2026.jpg',
        photoAlt: 'Monoplaza Ferrari SF-26 de la nueva era técnica de Fórmula 1 2026',
        powerLabel: 'V6 Híbrido 50/50 · MGU-K 350 kW + Combustible 100% Sostenible',
        minWeight: '768 kg (-30 kg)',
        width: '1.900 mm (-100 mm)',
        tyres: 'Pirelli 18" más estrechas',
        hotspots: [
          {
            code: '01',
            zone: 'Alerón delantero / ala delta',
            xPct: 24,
            yPct: 68,
            detail: '100 mm más estrecho y equipado con actuadores de aerodinámica activa (Modos X/Z) que pivotan los flaps en recta junto al alerón trasero.'
          },
          {
            code: '02',
            zone: 'Halo',
            xPct: 49,
            yPct: 41,
            detail: 'Nueva generación de célula más compacta (200 mm menos de distancia entre ejes) con luces laterales de seguridad de estado eléctrico del ERS.'
          },
          {
            code: '03',
            zone: 'Pontones',
            xPct: 58,
            yPct: 56,
            detail: 'Carenados adaptados para refrigerar baterías y MGU-K de 350 kW (el triple de potencia eléctrica que 2025) tras la eliminación del MGU-H.'
          },
          {
            code: '04',
            zone: 'Fondo plano / efecto suelo',
            xPct: 50,
            yPct: 75,
            detail: 'Piso parcialmente plano con difusor reducido (~30% menos carga total que 2025) para disminuir el drag y fomentar duelos cuerpo a cuerpo.'
          },
          {
            code: '05',
            zone: 'Neumáticos',
            xPct: 35,
            yPct: 68,
            detail: 'Llanta de 18 pulgadas mantenida, pero 25 mm más estrecha delante y 30 mm detrás para reducir masa rotacional y arrastre aerodinámico.'
          }
        ]
      }
    ];

    var evoIdx = 2;
    var evoHoverIdx = null;
    var evoPinIdx = null;

    function getActiveEvoSpotIdx() {
      return evoHoverIdx !== null ? evoHoverIdx : evoPinIdx;
    }

    function syncEvoHotspotUI() {
      var era = CAR_MILESTONES[evoIdx];
      var activeIdx = getActiveEvoSpotIdx();
      var spot = activeIdx !== null ? era.hotspots[activeIdx] || null : null;

      carEvoMount.querySelectorAll('[data-pin-idx]').forEach(function (pinEl) {
        var i = Number(pinEl.getAttribute('data-pin-idx'));
        var isA = activeIdx === i;
        var btn = pinEl.querySelector('.evo-pin-btn');
        var card = pinEl.querySelector('.evo-floating-card');
        if (btn) {
          btn.classList.toggle('is-active', isA);
          btn.setAttribute('aria-expanded', String(isA));
        }
        if (card) {
          card.hidden = !isA;
        }
      });

      carEvoMount.querySelectorAll('[data-spot-btn]').forEach(function (btnEl) {
        var i = Number(btnEl.getAttribute('data-spot-btn'));
        btnEl.classList.toggle('is-active', activeIdx === i);
      });

      var zoneDetailWrap = carEvoMount.querySelector('#evo-zone-detail-wrap');
      if (zoneDetailWrap) {
        if (spot) {
          zoneDetailWrap.innerHTML =
            '<div class="evo-zone-detail">' +
            '<span class="evo-zone-code">' + spot.code + '</span>' +
            '<div>' +
            '<strong class="evo-zone-title">' + spot.zone + ' (' + era.year + ')</strong>' +
            '<p class="evo-zone-copy">' + spot.detail + '</p>' +
            '</div>' +
            '</div>';
        } else {
          zoneDetailWrap.innerHTML =
            '<p class="evo-zone-copy" style="margin:0;font-family:monospace;font-size:12px;color:rgba(217,217,217,0.75);">' +
            'Pasa el cursor sobre los puntos del monoplaza (01–05) para visualizar las novedades técnicas de ' + era.year + '.' +
            '</p>';
        }
      }
    }

    function renderCarEvolution() {
      var era = CAR_MILESTONES[evoIdx];
      var activeIdx = getActiveEvoSpotIdx();
      var spot = activeIdx !== null ? era.hotspots[activeIdx] || null : null;

      var pinsHtml = era.hotspots.map(function (h, i) {
        var isA = activeIdx === i;
        var alignCls = h.xPct > 55 ? ' align-right' : '';
        var placeCls = h.yPct > 58 ? ' place-above' : '';
        return '<div class="evo-pin" data-pin-idx="' + i + '" style="left:' + h.xPct + '%;top:' + h.yPct + '%;">' +
          '<button type="button" class="evo-pin-btn' + (isA ? ' is-active' : '') + '" aria-expanded="' + isA + '" aria-label="' + h.zone + ': ' + h.detail + '">' + h.code + '</button>' +
          '<div class="evo-floating-card' + alignCls + placeCls + '" role="status"' + (isA ? '' : ' hidden') + '>' +
          '<span class="evo-floating-kicker">' + h.code + ' · ' + h.zone + '</span>' +
          '<p class="evo-floating-copy">' + h.detail + '</p>' +
          '</div>' +
          '</div>';
      }).join('');

      var zoneDetailHtml = spot
        ? '<div class="evo-zone-detail">' +
          '<span class="evo-zone-code">' + spot.code + '</span>' +
          '<div>' +
          '<strong class="evo-zone-title">' + spot.zone + ' (' + era.year + ')</strong>' +
          '<p class="evo-zone-copy">' + spot.detail + '</p>' +
          '</div>' +
          '</div>'
        : '<p class="evo-zone-copy" style="margin:0;font-family:monospace;font-size:12px;color:rgba(217,217,217,0.75);">' +
          'Pasa el cursor sobre los puntos del monoplaza (01–05) para visualizar las novedades técnicas de ' + era.year + '.' +
          '</p>';

      carEvoMount.innerHTML =
        '<div class="evo-shell">' +
        '<div class="evo-timeline-top">' +
        '<div class="evo-timeline-head"><span>Línea temporal · 2018 → 2026</span><span>Desliza o selecciona una temporada</span></div>' +
        '<div class="evo-year-nodes">' +
        CAR_MILESTONES.map(function (m, i) {
          return '<button type="button" class="evo-node-btn' + (i === evoIdx ? ' is-active' : '') + '" aria-pressed="' + (i === evoIdx) + '" data-evo-idx="' + i + '">' +
            '<span class="evo-node-year tabular-nums">' + m.year + '</span>' +
            '<span class="evo-node-tag">' + m.eraTag + '</span>' +
            '</button>';
        }).join('') +
        '</div>' +
        '<input type="range" id="evo-range-slider" class="evo-slider" min="0" max="4" step="1" value="' + evoIdx + '" aria-label="Seleccionar año del monoplaza entre 2018 y 2026" />' +
        '</div>' +
        '<div class="evo-photo-card">' +
        '<div class="evo-photo-bar">' +
        '<span class="evo-photo-caption">' + era.modelCaption + '</span>' +
        '<span class="evo-photo-hint">Pasa el cursor o haz clic en los puntos sobre el auto</span>' +
        '</div>' +
        '<div class="evo-photo-stage">' +
        '<img src="' + era.photoUrl + '" alt="' + era.photoAlt + '" referrerpolicy="no-referrer" class="evo-photo-img" id="evo-hero-photo" />' +
        '<div class="evo-photo-fallback" id="evo-photo-fallback" hidden>' +
        '<span style="font-family:monospace;font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:0.14em;color:#e52636;">/// FOTOGRAFÍA MONOPLAZA ' + era.year + '</span>' +
        '<p style="margin:8px 0 0;font-family:\'Barlow Condensed\',sans-serif;font-size:26px;font-weight:900;text-transform:uppercase;color:#FDFDFD;">' + era.modelCaption + '</p>' +
        '</div>' +
        '<div class="evo-photo-vignette" aria-hidden="true"></div>' +
        '<div class="evo-cost-badge">' +
        '<span class="evo-cost-kicker">Costo estimado ' + era.year + '</span>' +
        '<strong class="evo-cost-val tabular-nums">' + era.estimatedCost + '</strong>' +
        '</div>' +
        pinsHtml +
        '</div>' +
        '<div class="evo-zone-footer" aria-live="polite">' +
        '<div class="evo-hotspot-btns">' +
        era.hotspots.map(function (h, i) {
          return '<button type="button" class="evo-spot-btn' + (activeIdx === i ? ' is-active' : '') + '" data-spot-btn="' + i + '">' + h.code + ' · ' + h.zone + '</button>';
        }).join('') +
        '</div>' +
        '<div id="evo-zone-detail-wrap">' + zoneDetailHtml + '</div>' +
        '</div>' +
        '</div>' +
        '<div class="evo-spec-bar">' +
        '<div class="evo-spec-cell evo-spec-power"><span class="evo-spec-kicker">POTENCIA / UNIDAD DE POTENCIA</span><strong class="evo-spec-val evo-spec-power-val tabular-nums">' + era.powerLabel + '</strong></div>' +
        '<div class="evo-spec-cell"><span class="evo-spec-kicker">Peso mínimo</span><strong class="evo-spec-val tabular-nums">' + era.minWeight + '</strong></div>' +
        '<div class="evo-spec-cell"><span class="evo-spec-kicker">Anchura</span><strong class="evo-spec-val tabular-nums">' + era.width + '</strong></div>' +
        '<div class="evo-spec-cell"><span class="evo-spec-kicker">Neumáticos / Llantas</span><strong class="evo-spec-val tabular-nums">' + era.tyres + '</strong></div>' +
        '</div>' +
        '</div>';

      var photoImg = carEvoMount.querySelector('#evo-hero-photo');
      var photoFallback = carEvoMount.querySelector('#evo-photo-fallback');
      if (photoImg && photoFallback) {
        photoImg.addEventListener('error', function () {
          photoImg.hidden = true;
          photoFallback.hidden = false;
        });
      }

      var slider = carEvoMount.querySelector('#evo-range-slider');
      if (slider) {
        slider.addEventListener('input', function () {
          evoIdx = Number(slider.value);
          evoHoverIdx = null;
          evoPinIdx = null;
          renderCarEvolution();
        });
      }
      carEvoMount.querySelectorAll('[data-evo-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          evoIdx = Number(btn.getAttribute('data-evo-idx'));
          evoHoverIdx = null;
          evoPinIdx = null;
          renderCarEvolution();
        });
      });

      carEvoMount.querySelectorAll('[data-pin-idx]').forEach(function (pinEl) {
        var i = Number(pinEl.getAttribute('data-pin-idx'));
        var btn = pinEl.querySelector('.evo-pin-btn');
        pinEl.addEventListener('mouseenter', function () {
          evoHoverIdx = i;
          syncEvoHotspotUI();
        });
        pinEl.addEventListener('mouseleave', function () {
          if (evoHoverIdx === i) {
            evoHoverIdx = null;
            syncEvoHotspotUI();
          }
        });
        if (btn) {
          btn.addEventListener('click', function () {
            evoPinIdx = evoPinIdx === i ? null : i;
            syncEvoHotspotUI();
          });
          btn.addEventListener('focus', function () {
            evoHoverIdx = i;
            syncEvoHotspotUI();
          });
          btn.addEventListener('blur', function () {
            if (evoHoverIdx === i) {
              evoHoverIdx = null;
              syncEvoHotspotUI();
            }
          });
        }
      });

      carEvoMount.querySelectorAll('[data-spot-btn]').forEach(function (btnEl) {
        var i = Number(btnEl.getAttribute('data-spot-btn'));
        btnEl.addEventListener('mouseenter', function () {
          evoHoverIdx = i;
          syncEvoHotspotUI();
        });
        btnEl.addEventListener('mouseleave', function () {
          if (evoHoverIdx === i) {
            evoHoverIdx = null;
            syncEvoHotspotUI();
          }
        });
        btnEl.addEventListener('click', function () {
          evoPinIdx = evoPinIdx === i ? null : i;
          syncEvoHotspotUI();
        });
      });
    }

    renderCarEvolution();
  }

  /* ------------------------------------------------------------------------
     9D. VIS_04_ALTAIR ENCAPSULADO: EXCEPCIONES DEL DOMINIO
     ------------------------------------------------------------------------ */
  var vis04Wrapper = document.getElementById('excepciones-dominio-wrapper');
  if (vis04Wrapper) {
    var excSection = vis04Wrapper.querySelector('#exceptions');
    var excBtn = vis04Wrapper.querySelector('#surprise-toggle');
    var excCards = vis04Wrapper.querySelector('#surprise-cards');
    if (excSection && excBtn && excCards) {
      var excStories = Array.prototype.slice.call(excCards.querySelectorAll('.story'));
      var excLastW = -1;
      var alignExcStories = function () {
        excCards.style.removeProperty('--story-height');
        var maxH = 0;
        excStories.forEach(function (el) {
          var h = el.getBoundingClientRect().height;
          if (h > maxH) maxH = h;
        });
        if (maxH > 0) excCards.style.setProperty('--story-height', Math.ceil(maxH) + 'px');
      };
      excBtn.addEventListener('click', function () {
        var open = excSection.classList.toggle('open');
        excBtn.setAttribute('aria-expanded', String(open));
        excBtn.innerHTML = open ? 'Ocultar sorpresas <span aria-hidden="true">−</span>' : 'Revelar sorpresas <span aria-hidden="true">＋</span>';
        excSection.querySelectorAll('.reveal').forEach(function (el) { el.inert = !open; });
        window.requestAnimationFrame(alignExcStories);
      });
      window.addEventListener('resize', alignExcStories);
      if ('ResizeObserver' in window) {
        new ResizeObserver(function () {
          var w = excCards.clientWidth;
          if (w !== excLastW) { excLastW = w; alignExcStories(); }
        }).observe(excCards);
      }
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(alignExcStories).catch(function () {});
      }
      alignExcStories();
    }
  }

  /* ------------------------------------------------------------------------
     9E. DICCIONARIO DE LA VELOCIDAD (ACORDEÓN CON BANNERS FOTOGRÁFICOS HD)
     ------------------------------------------------------------------------ */
  var dictMount = document.getElementById('dictionary-accordion');
  if (dictMount) {
    var DICT_TERMS = [
      {
        id: 'escuderia',
        num: '01',
        term: 'Escudería',
        tag: 'CONSTRUCTOR / EQUIPO OFICIAL',
        bannerUrl: './assets/img/dict-escuderia.jpg',
        bannerAlt: 'Edificio de boxes y garajes de escuderías en el circuito de Fórmula 1',
        bannerCaption: 'Complejo de boxes y garajes oficiales de las escuderías en Gran Premio',
        def: 'Estructura deportiva, técnica y financiera que diseña, construye y opera dos monoplazas idénticos en cada Gran Premio. En la Fórmula 1 actual compiten diez escuderías (once desde 2026), y el rendimiento del auto diseñado en su fábrica explica gran parte de la distancia frente a sus rivales.'
      },
      {
        id: 'parrilla',
        num: '02',
        term: 'Parrilla (Starting Grid)',
        tag: 'FORMACIÓN DE LARGADA FIA',
        bannerUrl: './assets/img/dict-parrilla.jpg',
        bannerAlt: 'Parrilla de salida de Fórmula 1 formada en la recta principal antes de la largada',
        bannerCaption: 'Formación escalonada en dos columnas sobre la recta principal previa al semáforo',
        def: 'Formación escalonada en dos columnas sobre la recta principal desde donde arrancan los 20 monoplazas al apagarse las cinco luces rojas. Cada cajón de salida está separado por 8 metros longitudinales según el orden cronometrado en la clasificación del sábado.',
        meta: '20 cajones escalonados · 8 m entre filas · Línea limpia hacia P1'
      },
      {
        id: 'monoplaza',
        num: '03',
        term: 'Monoplaza',
        tag: 'CHASIS MONOCASCO DE CARBONO',
        bannerUrl: './assets/img/dict-monoplaza.jpg',
        bannerAlt: 'Vista de perfil de un monoplaza Red Bull RB18 de Fórmula 1 en acción en pista',
        bannerCaption: 'Monoplaza de cabina abierta y ruedas descubiertas diseñado para un único piloto',
        def: 'Automóvil de competición de cabina abierta y ruedas descubiertas diseñado para un único piloto. Su estructura central es una célula de supervivencia en fibra de carbono, equipada con alerones delantero y trasero, suelo de efecto Venturi y unidad de potencia híbrida superior a 1.000 CV.',
        meta: '798 kg mín. (2022–2025) · Hasta +5G laterales en curva · Unidad V6 híbrida'
      },
      {
        id: 'pole-position',
        num: '04',
        term: 'Pole position',
        tag: 'CLASIFICACIÓN Q1 · Q2 · Q3',
        bannerUrl: './assets/img/dict-pole-position.jpg',
        bannerAlt: 'Monoplaza rodando al límite durante la sesión de clasificación del Gran Premio de Italia',
        bannerCaption: 'Vuelta lanzada al límite durante la sesión clasificatoria Q1–Q3',
        def: 'Primer puesto de la parrilla de salida obtenido por el piloto que registra la vuelta más rápida durante la Q3, la fase decisiva de la clasificación del sábado. Arrancar en pole otorga pista libre en la primera curva y ventaja estratégica clave para controlar el ritmo de carrera.',
        meta: '3 rondas eliminatorias (Q1 / Q2 / Q3) · Vuelta única sin tráfico ni combustible extra'
      },
      {
        id: 'pit-stop',
        num: '05',
        term: 'Pit stop / Speed stop',
        tag: 'PARADA EN BOXES · ~2.0 SEGUNDOS',
        bannerUrl: './assets/img/dict-pit-stop.jpg',
        bannerAlt: 'Mecánicos realizando un pit stop sincronizado sobre un monoplaza en la calle de boxes',
        bannerCaption: 'Detención en boxes con cambio simultáneo de los cuatro neumáticos',
        def: 'Detención táctica en la calle de boxes para cambiar los cuatro neumáticos y ajustar el ángulo del alerón delantero o cumplir penalizaciones. El reglamento prohíbe repostar combustible desde 2010, por lo que más de 20 mecánicos sincronizados completan el cambio en torno a 1,8 a 2,5 segundos.',
        meta: 'Límite 80 km/h en pit lane · +20 mecánicos · Cambio obligatorio de compuesto en seco'
      },
      {
        id: 'compuestos',
        num: '06',
        term: 'Compuestos de neumáticos',
        tag: 'PIRELLI P ZERO · CÓDIGO DE COLOR FIA',
        bannerUrl: './assets/img/dict-compuestos.jpg',
        bannerAlt: 'Gama completa de compuestos de neumáticos Pirelli P Zero utilizados en la Fórmula 1',
        bannerCaption: 'Gama Pirelli P Zero: compuestos Blando, Medio, Duro, Intermedio y Lluvia Extrema',
        def: 'Cinco especificaciones visuales identificadas por bandas de color en el flanco que equilibran adherencia instantánea y degradación térmica: Blando (rojo), Medio (amarillo) y Duro (blanco) para asfalto seco; Intermedios (verde) para pista húmeda y Lluvia Extrema (azul) para lluvia intensa.',
        meta: 'Uso obligatorio de 2 compuestos de seco distintos en carrera sin lluvia'
      }
    ];
    var dictOpenId = 'escuderia';

    function renderDictionary() {
      dictMount.innerHTML = DICT_TERMS.map(function (it) {
        var isOpen = dictOpenId === it.id;
        var panelId = 'dict-panel-' + it.id;
        return '<div class="dict-item' + (isOpen ? ' is-open' : '') + '">' +
          '<button type="button" class="dict-trigger" aria-expanded="' + isOpen + '" aria-controls="' + panelId + '" data-dict-id="' + it.id + '">' +
          '<span class="dict-trigger-left"><span class="dict-num">' + it.num + '</span><span><span class="dict-term-title">' + it.term + '</span><span class="dict-term-sub">' + it.tag + '</span></span></span>' +
          '<span class="dict-plus" aria-hidden="true">+</span>' +
          '</button>' +
          (isOpen
            ? '<div id="' + panelId + '" class="dict-panel">' +
              '<div class="dict-banner">' +
              '<img src="' + it.bannerUrl + '" alt="' + it.bannerAlt + '" referrerpolicy="no-referrer" class="dict-banner-img" />' +
              '<div class="dict-banner-fallback" hidden>' +
              '<span style="font-family:monospace;font-size:12px;font-weight:900;text-transform:uppercase;letter-spacing:0.14em;color:#e52636;">/// BANNER ' + it.num + ' · ' + it.tag + '</span>' +
              '<p style="margin:8px 0 0;font-family:\'Barlow Condensed\',sans-serif;font-size:24px;font-weight:900;text-transform:uppercase;color:#FDFDFD;">' + it.term + '</p>' +
              '</div>' +
              '<div class="dict-banner-fade" aria-hidden="true"></div>' +
              '<div class="dict-banner-meta">' +
              '<span class="dict-banner-tag">' + it.num + ' // ' + it.tag + '</span>' +
              '<span class="dict-banner-caption">' + it.bannerCaption + '</span>' +
              '</div>' +
              '</div>' +
              '<div class="dict-copy"><p>' + it.def + '</p>' + (it.meta ? '<p class="dict-meta-line">' + it.meta + '</p>' : '') + '</div>' +
              '</div>'
            : '') +
          '</div>';
      }).join('');

      dictMount.querySelectorAll('.dict-banner-img').forEach(function (img) {
        img.addEventListener('error', function () {
          img.hidden = true;
          var fb = img.parentElement && img.parentElement.querySelector('.dict-banner-fallback');
          if (fb) fb.hidden = false;
        });
      });

      dictMount.querySelectorAll('[data-dict-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-dict-id');
          dictOpenId = dictOpenId === id ? null : id;
          renderDictionary();
        });
      });
    }

    renderDictionary();
  }

  /* ------------------------------------------------------------------------
     10. PARTE 11: SELECTOR DE ESCUDERÍA + AUTO GRANDE + CORTINA DE COLOR
     ------------------------------------------------------------------------ */
  var fanGrid = document.getElementById('fan-grid');
  var fanConfirmed = document.getElementById('fan-confirmed');

  function showFanConfirmation(team) {
    if (!fanGrid || !fanConfirmed) return;
    fanGrid.style.display = 'none';
    fanConfirmed.style.display = 'block';
    fanConfirmed.innerHTML =
      '<div class="fan-confirmed" style="border-color:' + team.color + '">' +
      '<div class="fan-confirmed-logo">' + getTeamLogoSvg(team.id) + '</div>' +
      '<div>' +
      '<p class="eyebrow" style="margin:0;">' + team.base + ' · ' + team.titles + (team.titles === 1 ? ' título de Constructores' : ' títulos de Constructores') + '</p>' +
      '<h3 class="fan-confirmed-title">¡TE HAS SUMADO A APOYAR A LA ESCUDERÍA <span style="color:' + team.color + '">' + team.name.toUpperCase() + '</span>!</h3>' +
      '<p class="section-copy" style="margin-top:10px;font-size:15px;">' + team.fact + '</p>' +
      '<div class="fan-actions">' +
      '<button type="button" id="btn-change-team" class="btn-white">↻ Cambiar escudería</button>' +
      '<button type="button" id="btn-share-story" class="btn-blue">Compartir webstory</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    document.getElementById('btn-change-team').addEventListener('click', function () {
      fanConfirmed.style.display = 'none';
      fanGrid.style.display = 'grid';
    });

    document.getElementById('btn-share-story').addEventListener('click', function () {
      var btn = this;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).catch(function () {});
      }
      btn.textContent = '✓ Enlace copiado';
      setTimeout(function () { btn.textContent = 'Compartir webstory'; }, 2400);
    });
  }

  function triggerCarPass(team) {
    if (prefersReduced) {
      showFanConfirmation(team);
      return;
    }
    var overlay = document.createElement('div');
    overlay.className = 'car-pass-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML =
      '<div class="car-pass-curtain" style="background:' + team.color + ';"></div>' +
      '<div class="car-pass-runner">' +
      '<div class="car-pass-wake" style="background:linear-gradient(90deg,rgba(0,0,0,0),#FDFDFD 60%,' + team.color + ');"></div>' +
      '<div class="car-pass-car-wrap">' + createCarSvg(team.color, '#FDFDFD', true) + '</div>' +
      '</div>';
    document.body.appendChild(overlay);

    setTimeout(function () { showFanConfirmation(team); }, 620);
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    }, 1200);
  }

  if (fanGrid) {
    GRID_TEAMS.forEach(function (team) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'team-card';
      card.innerHTML =
        '<span class="team-card-stripe" style="background:' + team.color + '"></span>' +
        '<span class="team-card-logo">' + getTeamLogoSvg(team.id) + '</span>' +
        '<span>' +
        '<span class="team-card-name" style="display:block;">' + team.name + '</span>' +
        '<span class="team-card-titles tabular-nums" style="display:block;">' + team.titles + (team.titles === 1 ? ' título constructores' : ' títulos constructores') + '</span>' +
        '</span>';
      card.addEventListener('click', function () { triggerCarPass(team); });
      fanGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     11. CIERRE INTERACTIVO: SIMULADOR REAL DE REFLEJOS EN LARGADA F1
     ------------------------------------------------------------------------ */
  var gantryEl = document.getElementById('gantry-lights');
  var clockEl = document.getElementById('reaction-clock');
  var substatusEl = document.getElementById('reaction-substatus');
  var actionBtn = document.getElementById('btn-reaction-action');
  var feedbackEl = document.getElementById('reaction-feedback');

  var reactionPhase = 'idle';
  var lightsTimers = [];
  var reactionRaf = null;
  var reactionStartTime = 0;

  if (gantryEl) {
    var podsHtml = '';
    for (var p = 0; p < 5; p++) {
      podsHtml += '<div class="gantry-pod" data-pod="' + p + '"><span class="gantry-bulb"></span><span class="gantry-bulb"></span></div>';
    }
    gantryEl.innerHTML = podsHtml;
  }

  function clearReactionHandles() {
    while (lightsTimers.length) {
      clearTimeout(lightsTimers.pop());
    }
    if (reactionRaf !== null) {
      cancelAnimationFrame(reactionRaf);
      reactionRaf = null;
    }
  }

  function paintGantry(mode, litRedCount) {
    if (!gantryEl) return;
    var pods = gantryEl.querySelectorAll('.gantry-pod');
    pods.forEach(function (pod, idx) {
      var bulbs = pod.querySelectorAll('.gantry-bulb');
      bulbs.forEach(function (b) {
        b.classList.remove('is-red', 'is-green');
        if (mode === 'green') {
          b.classList.add('is-green');
        } else if (mode === 'red' && idx < litRedCount) {
          b.classList.add('is-red');
        }
      });
    });
  }

  function formatSeconds(ms) {
    return (ms / 1000).toFixed(3) + ' s';
  }

  function getDiagnostic(ms) {
    if (ms < 220) {
      return {
        tier: 'NIVEL POLE / CAMPEÓN',
        color: '#00E676',
        text: '¡REFLEJOS DE CAMPEÓN! Reaccionaste en ' + ms + ' ms. Tienes exactamente la misma velocidad de reacción que Max Verstappen o Lewis Hamilton en una largada real de Fórmula 1.'
      };
    }
    if (ms <= 350) {
      return {
        tier: 'PILOTO DE PARRILLA',
        color: '#00E676',
        text: '¡BUENA LARGADA! Marcaste ' + ms + ' ms. Tienes reflejos de piloto de parrilla (más rápido que el parpadeo de un ojo o un gato atento). Un poco más de práctica y peleas la pole.'
      };
    }
    if (ms <= 600) {
      return {
        tier: 'ZONA MEDIA',
        color: '#004AAD',
        text: 'RITMO DE ZONA MEDIA (' + ms + ' ms). Tienes los reflejos de un conductor atento en carretera, pero en la F1 ya te habrían adelantado tres autos antes de llegar a la primera curva.'
      };
    }
    return {
      tier: 'PRÁCTICA EN PISTA',
      color: '#E21E20',
      text: 'HAY QUE AFINAR LOS REFLEJOS (' + ms + ' ms). Debes estar mucho más atento a las luces del semáforo, ¡pero no te preocupes, puedes seguir intentándolo hasta lograr tiempo de corredor!'
    };
  }

  function startReactionSequence() {
    clearReactionHandles();
    reactionPhase = 'countdown';
    paintGantry('off', 0);

    if (clockEl) {
      clockEl.textContent = '0.000 s';
      clockEl.className = 'reaction-clock tabular-nums';
    }
    if (substatusEl) substatusEl.textContent = 'Preparando secuencia de luces...';
    if (feedbackEl) {
      feedbackEl.style.display = 'none';
      feedbackEl.className = 'reaction-feedback';
      feedbackEl.innerHTML = '';
    }
    if (actionBtn) {
      actionBtn.className = 'btn-reaction-action is-countdown';
      actionBtn.textContent = 'ESPERA LA LUZ VERDE... (¡NO TE ADELANTES!)';
    }

    for (var step = 1; step <= 5; step++) {
      (function (n) {
        lightsTimers.push(setTimeout(function () {
          paintGantry('red', n);
          if (substatusEl) substatusEl.textContent = 'Luces rojas encendidas: ' + n + ' / 5';
        }, n * 700));
      })(step);
    }

    var randomHold = 1000 + Math.random() * 1800;
    var greenDelay = 5 * 700 + randomHold;

    lightsTimers.push(setTimeout(function () {
      reactionPhase = 'green';
      paintGantry('green', 5);
      reactionStartTime = performance.now();

      if (clockEl) clockEl.className = 'reaction-clock tabular-nums is-green';
      if (substatusEl) substatusEl.textContent = '¡LUZ VERDE! DETÉN EL RELOJ';
      if (actionBtn) {
        actionBtn.className = 'btn-reaction-action is-green';
        actionBtn.textContent = '¡FRENAR / DETENER CRONÓMETRO AHORA!';
      }

      function tick() {
        if (reactionPhase !== 'green') return;
        var nowMs = performance.now() - reactionStartTime;
        if (clockEl) clockEl.textContent = formatSeconds(nowMs);
        reactionRaf = requestAnimationFrame(tick);
      }
      reactionRaf = requestAnimationFrame(tick);
    }, greenDelay));
  }

  if (actionBtn) {
    actionBtn.addEventListener('click', function () {
      if (reactionPhase === 'idle' || reactionPhase === 'finished' || reactionPhase === 'jump_start') {
        startReactionSequence();
        return;
      }

      if (reactionPhase === 'countdown') {
        clearReactionHandles();
        reactionPhase = 'jump_start';
        if (clockEl) {
          clockEl.textContent = '0.000 s';
          clockEl.className = 'reaction-clock tabular-nums is-fault';
        }
        if (substatusEl) substatusEl.textContent = 'Penalización FIA · Salida anticipada';
        if (actionBtn) {
          actionBtn.className = 'btn-reaction-action';
          actionBtn.textContent = 'VOLVER A INTENTAR';
        }
        if (feedbackEl) {
          feedbackEl.style.display = 'block';
          feedbackEl.className = 'reaction-feedback is-fault';
          feedbackEl.innerHTML =
            '<p style="margin:0;font-size:15px;font-weight:900;text-transform:uppercase;letter-spacing:0.04em;color:#E21E20;">' +
            '¡SALIDA EN FALSO (JUMP START)! Te adelantaste antes de la luz verde.' +
            '</p>';
        }
        return;
      }

      if (reactionPhase === 'green') {
        var finalMs = Math.max(1, performance.now() - reactionStartTime);
        var roundedMs = Math.round(finalMs);
        clearReactionHandles();
        reactionPhase = 'finished';

        if (clockEl) {
          clockEl.textContent = formatSeconds(finalMs);
          clockEl.className = 'reaction-clock tabular-nums is-green';
        }
        if (substatusEl) substatusEl.textContent = 'Tiempo registrado: ' + roundedMs + ' ms';
        if (actionBtn) {
          actionBtn.className = 'btn-reaction-action';
          actionBtn.textContent = 'VOLVER A INTENTAR';
        }

        var diag = getDiagnostic(roundedMs);
        if (feedbackEl) {
          feedbackEl.style.display = 'block';
          feedbackEl.className = 'reaction-feedback';
          feedbackEl.style.borderColor = diag.color;
          feedbackEl.innerHTML =
            '<div class="reaction-feedback-head">' +
            '<span class="reaction-feedback-tier" style="color:' + diag.color + ';">' + diag.tier + '</span>' +
            '<span class="reaction-feedback-ms">' + formatSeconds(finalMs) + ' (' + roundedMs + ' ms)</span>' +
            '</div>' +
            '<p class="reaction-feedback-copy">' + diag.text + '</p>';
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     12. REVELADO ÚNICO AL HACER SCROLL (IntersectionObserver once, 60fps)
     ------------------------------------------------------------------------ */
  var revealTargets = document.querySelectorAll('.reveal-on-scroll');
  if (revealTargets.length && 'IntersectionObserver' in window && !prefersReduced) {
    revealTargets.forEach(function (el) { el.classList.add('is-pending'); });
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending');
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.01, rootMargin: '140px 0px 140px 0px' });
    revealTargets.forEach(function (el) { revealObserver.observe(el); });
    setTimeout(function () {
      revealTargets.forEach(function (el) {
        el.classList.remove('is-pending');
        el.classList.add('is-revealed');
      });
    }, 4200);
  }

  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWebstory);
  } else {
    initWebstory();
  }
})();
