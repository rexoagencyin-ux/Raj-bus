(() => {
  'use strict';

  const autoParam = new URLSearchParams(location.search).get('autostart');
  if (autoParam && /^\/game(?:\/(?:index\.html)?)?$/.test(location.pathname)) {
    document.documentElement.classList.add('bp-autostart');
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ICONS = {
    user: '<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    trophy: '<path d="M7 3h10v5a5 5 0 0 1-10 0V3Z" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3M12 13v4M8 21h8M10 17h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    save: '<path d="M5 3h11l4 4v14H5V3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M8 3v5h7V3M8 21v-6h8v6" stroke="currentColor" stroke-width="1.8" fill="none"/>',
    globe: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" stroke="currentColor" stroke-width="1.6" fill="none"/>',
    route: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11Z" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="12" cy="10" r="2.2" stroke="currentColor" stroke-width="1.8" fill="none"/>',
    wheel: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9" fill="none"/><circle cx="12" cy="12" r="2.2" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M3.5 10.5 9.8 11.6M20.5 10.5l-6.3 1.1M12 14.2V21" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
    garage: '<path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-9.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M7 21v-8h10v8M9 16h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
    paint: '<path d="M4 5h12v5H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M16 7.5h2.5v4.5l-6.5 1.5V17M12 17v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    map: '<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="1.7" fill="none"/>',
    help: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.7.9c0 1.6-2.3 2-2.3 3.4M12 17.2h.01" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" fill="none"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/><circle cx="16" cy="7" r="2.2" stroke="currentColor" stroke-width="1.8" fill="none"/><circle cx="10" cy="17" r="2.2" stroke="currentColor" stroke-width="1.8" fill="none"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M8 20h8M12 16v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    bus: '<rect x="4" y="3" width="16" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M4 9h16M4 14h16M7 19v2M17 19v2M7.5 16.5h1M15.5 16.5h1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    volume: '<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
    sunMoon: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" fill="none"/><path d="M12 3a9 9 0 0 0 0 18V3Z" fill="currentColor" opacity="0.8"/>',
    close: '<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/>',
    car: '<path d="M5 11 7 5h10l2 6M4 11h16v6H4zM6 17v2M18 17v2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/>',
    play: '<path d="M7 5l12 7-12 7V5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="none"/>',
    maximize: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
  };

  function makeIcon(name, cls = 'bp-icon') {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', cls);
    svg.innerHTML = ICONS[name] || ICONS.bus;
    return svg;
  }

  function makeSquareBtn(iconName, title, onClick, extraCls = '') {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = ('bp-sq-btn ' + extraCls).trim();
    b.title = title;
    b.setAttribute('aria-label', title);
    b.append(makeIcon(iconName, 'bp-icon'));
    if (onClick) b.onclick = onClick;
    return b;
  }

  function coachLabel(v) {
    if (!v) return 'Siddhivinayak 2+2';
    return v.name + (v.id === 'volvo' ? ' 9600' : v.id === 'regional23' ? ' 2+3' : v.id === 'regional' ? ' 2+2' : '');
  }

  function readDriverStats() {
    let funds = '₹8,000';
    let lvl = 1;
    let routeText = document.getElementById('leg')?.textContent?.trim() || 'Kala Nagar → Avantinagar';
    try {
      const raw = localStorage.getItem('mp27.career') || localStorage.getItem('mp36.career');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.funds === 'number') funds = '₹' + Math.round(parsed.funds).toLocaleString('en-IN');
        if (typeof parsed?.level === 'number') lvl = Math.max(1, parsed.level);
      }
    } catch {}
    const fundsEl = document.getElementById('funds81');
    if (fundsEl && /₹\s*[\d,]+/.test(fundsEl.textContent || '')) {
      const m = fundsEl.textContent.match(/₹\s*[\d,]+/);
      if (m) funds = m[0];
    }
    const qRoute = document.getElementById('quickRoute12');
    if (qRoute && qRoute.selectedOptions?.[0]) {
      routeText = qRoute.selectedOptions[0].textContent.trim();
    }
    return { lvl, funds, routeText };
  }

  function saveLauncherPref(key, val) {
    try {
      const prefs = JSON.parse(localStorage.getItem('mp27.uiPrefs') || '{}');
      prefs[key] = val;
      localStorage.setItem('mp27.uiPrefs', JSON.stringify(prefs));
      if (key === 'screen') localStorage.setItem('mp40.screen', val);
    } catch {}
  }

  function loadLauncherPrefs() {
    try {
      return Object.assign({
        quality: '3', fps: '30', shadows: '1', screen: 'wide', scale: '80',
        steering: 'wheel', assist: '1', haptic: '1', trans: 'Automatic',
        weather: 'day', sound: '1', volume: '90', skin: 'Default skin'
      }, JSON.parse(localStorage.getItem('mp27.uiPrefs') || '{}'));
    } catch {
      return { quality: '3', fps: '30', shadows: '1', screen: 'wide', scale: '80', steering: 'wheel', assist: '1', haptic: '1', trans: 'Automatic', weather: 'day', sound: '1', volume: '90', skin: 'Default skin' };
    }
  }

  function buildCleanTopBar(id, opts = {}) {
    const bar = document.createElement('div');
    bar.id = id;
    bar.className = 'bp-topbar';
    const st = readDriverStats();

    const left = document.createElement('div');
    left.className = 'bp-top-left';

    const prof = document.createElement(opts.onProfileClick ? 'button' : 'div');
    if (opts.onProfileClick) {
      prof.type = 'button';
      prof.onclick = opts.onProfileClick;
    }
    prof.className = 'bp-profile-box';
    const pTxt = document.createElement('div');
    const pName = document.createElement('span');
    pName.textContent = 'Driver HQ';
    const pSub = document.createElement('small');
    pSub.textContent = 'Level ' + st.lvl + ' · Local Profile';
    pTxt.append(pName, pSub);
    prof.append(makeIcon('user', 'bp-icon'), pTxt);

    const wallet = document.createElement(opts.onWalletClick ? 'button' : 'div');
    if (opts.onWalletClick) {
      wallet.type = 'button';
      wallet.onclick = opts.onWalletClick;
    }
    wallet.className = 'bp-wallet-box';
    const wAmt = document.createElement('span');
    wAmt.className = 'bp-wallet-amt';
    wAmt.textContent = st.funds;
    wallet.append(wAmt);

    left.append(prof, wallet);

    if (!opts.minimal) {
      const routePill = document.createElement('button');
      routePill.type = 'button';
      routePill.className = 'bp-route-pill';
      const rTxt = document.createElement('span');
      rTxt.textContent = st.routeText;
      routePill.append(makeIcon('route', 'bp-icon bp-icon-sm'), rTxt);
      if (opts.onRouteClick) routePill.onclick = opts.onRouteClick;
      left.append(routePill);
      bar._rTxt = rTxt;
    }

    const right = document.createElement('div');
    right.className = 'bp-top-right';
    if (opts.rightButtons) opts.rightButtons.forEach(b => right.append(b));

    bar.append(left, right);
    return { bar, wAmt, rTxt: bar._rTxt };
  }

  function setGameHref(anchor, coachId, autoType, extraParams) {
    if (!anchor) return;
    try {
      const u = new URL(anchor.getAttribute('href') || 'game/?coach=regional&line=indore', location.href);
      if (coachId) u.searchParams.set('coach', coachId);
      if (autoType) u.searchParams.set('autostart', autoType);
      else u.searchParams.delete('autostart');
      if (extraParams) {
        for (const [k, v] of Object.entries(extraParams)) {
          if (v) u.searchParams.set(k, v);
          else u.searchParams.delete(k);
        }
      }
      anchor.href = u.pathname + u.search;
    } catch {}
  }

  /* ==============================================================
     PART A: INITIAL HOME MENU (raw/assets/www/index.html)
     ============================================================== */
  function setupLauncherHome() {
    const main = document.querySelector('main');
    const art = document.getElementById('art');
    if (!main || !art || main.dataset.bpLauncherReady) return;
    main.dataset.bpLauncherReady = '1';

    const playAnchor = document.getElementById('play');
    const coachSel = document.getElementById('coach');
    const savedCoach = (() => { try { return localStorage.getItem('mp27.selectedCoach'); } catch { return ''; } })();
    const fleet = window.mp27?.fleet || [];
    const activeCoachObj = fleet.find(v => v.id === (savedCoach || coachSel?.value || 'regional')) || fleet[0];

    if (activeCoachObj) {
      if (coachSel) coachSel.value = activeCoachObj.id;
      if (savedCoach && savedCoach !== 'regional') {
        art.src = 'media/' + activeCoachObj.id + '.webp';
      }
      setGameHref(playAnchor, activeCoachObj.id, 'drive');
    } else {
      setGameHref(playAnchor, null, 'drive');
    }

    const careerAnchor = document.createElement('a');
    careerAnchor.id = 'bpCareerGo';
    careerAnchor.hidden = true;
    careerAnchor.href = 'game/?coach=' + encodeURIComponent(activeCoachObj?.id || 'regional') + '&line=indore&autostart=career';
    main.append(careerAnchor);

    const roadsDlg = document.getElementById('roads');
    const routeTitleEl = document.getElementById('routeTitle');
    const departLink = document.getElementById('depart');

    const syncRoadsLabels = () => {
      const isCareer = window.__bpRoadsMode === 'career';
      if (routeTitleEl) {
        routeTitleEl.textContent = isCareer ? 'Select Map · Career Mode' : 'Route Explorer';
      }
      if (departLink && departLink.firstChild && departLink.firstChild.nodeType === 3) {
        const wantText = isCareer ? 'Play Career on This Map ' : 'Start Drive ';
        if (departLink.firstChild.nodeValue !== wantText) departLink.firstChild.nodeValue = wantText;
      }
    };

    const openRoadsDialog = (mode = 'drive') => {
      window.__bpRoadsMode = mode;
      document.querySelector('[data-open="roads"]')?.click();
      syncRoadsLabels();
    };

    if (roadsDlg) {
      roadsDlg.addEventListener('close', () => {
        window.__bpRoadsMode = 'drive';
        syncRoadsLabels();
      });
      if (departLink) {
        new MutationObserver(syncRoadsLabels).observe(departLink, { childList: true, characterData: true, subtree: true });
      }
    }

    const { bar: topBar, rTxt } = buildCleanTopBar('bpLauncherTopBar', {
      onProfileClick: () => openRoadsDialog('career'),
      onWalletClick: () => {
        window.__bpGarTab = 'buses';
        document.querySelector('[data-open="showroom"]')?.click();
      },
      onRouteClick: () => openRoadsDialog('drive'),
      rightButtons: [
        makeSquareBtn('play', 'Watch Gameplay', () => document.querySelector('[data-open="reel"]')?.click())
      ]
    });
    main.prepend(topBar);

    const syncTopRoute = () => {
      const legText = document.getElementById('leg')?.textContent?.trim() || 'Kala Nagar → Avantinagar';
      const curId = coachSel?.value || 'regional';
      const curCoach = fleet.find(v => v.id === curId);
      if (rTxt) rTxt.textContent = (curCoach ? coachLabel(curCoach) + ' · ' : '') + legText;
      setGameHref(playAnchor, curId, 'drive');
      setGameHref(careerAnchor, curId, 'career');
    };
    const leg = document.getElementById('leg');
    if (leg) new MutationObserver(syncTopRoute).observe(leg, { childList: true, characterData: true, subtree: true });
    syncTopRoute();

    const bottom = document.createElement('div');
    bottom.className = 'bp-home-bottom';

    const stack = document.createElement('div');
    stack.className = 'bp-home-stack';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'bp-play-cta';
    const playTxt = document.createElement('div');
    const pStrong = document.createElement('strong');
    pStrong.textContent = 'PLAY';
    const pSmall = document.createElement('small');
    pSmall.textContent = 'START DRIVE';
    playTxt.append(pStrong, pSmall);
    playBtn.append(makeIcon('wheel', 'bp-icon-xl'), playTxt);
    playBtn.onclick = () => {
      setGameHref(playAnchor, coachSel?.value || 'regional', 'drive');
      playAnchor?.click();
    };

    const careerBtn = document.createElement('button');
    careerBtn.type = 'button';
    careerBtn.className = 'bp-wide-btn';
    careerBtn.append(makeIcon('trophy', 'bp-icon'), document.createTextNode('Career'));
    careerBtn.onclick = () => openRoadsDialog('career');

    const tri = document.createElement('div');
    tri.className = 'bp-home-tri';
    const makeTile = (icon, label, fn) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bp-tile-btn';
      b.append(makeIcon(icon, 'bp-icon'), document.createTextNode(label));
      b.onclick = fn;
      return b;
    };
    tri.append(
      makeTile('garage', 'Garage', () => {
        window.__bpGarTab = 'buses';
        document.querySelector('[data-open="showroom"]')?.click();
      }),
      makeTile('paint', 'Customize', () => {
        window.__bpGarTab = 'skins';
        document.querySelector('[data-open="showroom"]')?.click();
      }),
      makeTile('route', 'Routes', () => openRoadsDialog('drive'))
    );
    stack.append(playBtn, careerBtn, tri);

    const utils = document.createElement('div');
    utils.className = 'bp-home-utils';
    utils.append(
      makeSquareBtn('bus', 'Preview Next Bus', () => {
        document.getElementById('next')?.click();
        try { if (coachSel?.value) localStorage.setItem('mp27.selectedCoach', coachSel.value); } catch {}
        syncTopRoute();
      }, 'bp-danger'),
      makeSquareBtn('help', 'Mobile Guide', () => document.querySelector('[data-open="guide"]')?.click()),
      makeSquareBtn('sliders', 'Settings', () => openLauncherSettings())
    );

    bottom.append(stack, utils);
    main.append(bottom);

    if (departLink) {
      departLink.addEventListener('click', () => {
        const autoMode = window.__bpRoadsMode === 'career' ? 'career' : 'drive';
        const tripName = autoMode === 'career' ? (document.getElementById('trip')?.textContent?.trim() || '') : '';
        setGameHref(departLink, coachSel?.value || 'regional', autoMode, tripName ? { map: tripName } : null);
      }, true);
    }

    setupLauncherGarage(syncTopRoute);
    setupLauncherSettings();
  }

  function setupLauncherGarage(onSelectDone) {
    const dlg = document.getElementById('showroom');
    if (!dlg || dlg.dataset.bpGarReady) return;
    dlg.dataset.bpGarReady = '1';

    const { bar: topBar } = buildCleanTopBar('bpLGarTopBar', {
      minimal: true,
      rightButtons: [makeSquareBtn('close', 'Close Garage', () => dlg.close())]
    });
    dlg.prepend(topBar);

    const body = document.createElement('div');
    body.id = 'bpLauncherGarageBody';

    const switcher = document.createElement('div');
    switcher.className = 'bp-gar-switcher';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'bp-gar-arrow';
    prevBtn.textContent = '‹';
    prevBtn.onclick = () => document.getElementById('backCoach')?.click();

    const labelBox = document.createElement('div');
    labelBox.className = 'bp-gar-label';
    const cName = document.createElement('strong');
    cName.textContent = 'Siddhivinayak 2+2';
    const cCounter = document.createElement('small');
    cCounter.textContent = '01 / 10';
    labelBox.append(cName, cCounter);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'bp-gar-arrow';
    nextBtn.textContent = '›';
    nextBtn.onclick = () => document.getElementById('nextCoach')?.click();
    switcher.append(prevBtn, labelBox, nextBtn);

    const panel = document.createElement('aside');
    panel.className = 'bp-gar-panel';

    const tabsRow = document.createElement('div');
    tabsRow.className = 'bp-gar-tabs';
    const seg = document.createElement('div');
    seg.className = 'bp-gar-tabs-seg';
    const tabBuses = document.createElement('button');
    tabBuses.type = 'button';
    tabBuses.textContent = 'Buses';
    tabBuses.setAttribute('aria-pressed', 'true');
    const tabSkins = document.createElement('button');
    tabSkins.type = 'button';
    tabSkins.textContent = 'Skins';
    tabSkins.setAttribute('aria-pressed', 'false');
    seg.append(tabBuses, tabSkins);
    tabsRow.append(seg);

    const fleet = window.mp27?.fleet || [];
    const fleetBtnsHost = document.getElementById('fleet');
    const busesBox = document.createElement('div');
    busesBox.className = 'bp-skin-list';
    const busBtns = [];

    fleet.forEach((v, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bp-skin-btn';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = coachLabel(v);
      const capSmall = document.createElement('small');
      capSmall.textContent = v.capacity + (v.bed ? ' Berths' : ' Seats');
      b.append(titleSpan, capSmall);
      b.setAttribute('aria-pressed', String(i === 0));
      b.onclick = () => {
        fleetBtnsHost?.children[i]?.click();
        try { localStorage.setItem('mp27.selectedCoach', v.id); } catch {}
        syncBusActive();
      };
      busBtns.push(b);
      busesBox.append(b);
    });

    const prefs = loadLauncherPrefs();
    const skinsBox = document.createElement('div');
    skinsBox.className = 'bp-skin-list';
    skinsBox.hidden = true;
    const skinNames = ['Default skin', 'Marigold', 'Peacock', 'Crimson', 'Cobalt', 'Arctic white'];
    const skinBtns = [];
    skinNames.forEach(nm => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bp-skin-btn';
      b.textContent = nm;
      b.setAttribute('aria-pressed', String(prefs.skin === nm));
      b.onclick = () => {
        skinBtns.forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        saveLauncherPref('skin', nm);
      };
      skinBtns.push(b);
      skinsBox.append(b);
    });

    const syncGarTab = tab => {
      const isSkins = tab === 'skins';
      tabBuses.setAttribute('aria-pressed', String(!isSkins));
      tabSkins.setAttribute('aria-pressed', String(isSkins));
      busesBox.hidden = isSkins;
      skinsBox.hidden = !isSkins;
    };
    tabBuses.onclick = () => { window.__bpGarTab = 'buses'; syncGarTab('buses'); };
    tabSkins.onclick = () => { window.__bpGarTab = 'skins'; syncGarTab('skins'); };

    const coachSel = document.getElementById('coach');
    const applySelectedCoachToHome = () => {
      const cid = coachSel?.value || 'regional';
      const obj = fleet.find(x => x.id === cid);
      if (obj) {
        try { localStorage.setItem('mp27.selectedCoach', obj.id); } catch {}
        const artEl = document.getElementById('art');
        if (artEl) artEl.src = 'media/' + obj.id + '.webp';
        setGameHref(document.getElementById('play'), obj.id, 'drive');
        setGameHref(document.getElementById('bpCareerGo'), obj.id, 'career');
        onSelectDone?.();
      }
    };

    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'bp-gar-foot-btn bp-gar-drive-btn';
    selectBtn.textContent = 'Select Bus';
    selectBtn.onclick = () => {
      applySelectedCoachToHome();
      dlg.close();
    };

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'bp-gar-foot-btn';
    backBtn.textContent = 'Back';
    backBtn.onclick = () => dlg.close();

    panel.append(tabsRow, busesBox, skinsBox, selectBtn, backBtn);
    body.append(switcher, panel);
    dlg.append(body);

    const modelEl = document.getElementById('model');
    const numEl = document.getElementById('number');
    function syncBusActive() {
      const cid = coachSel?.value;
      const activeIdx = fleet.findIndex(v => v.id === cid);
      busBtns.forEach((b, idx) => b.setAttribute('aria-pressed', String(idx === activeIdx)));
      if (activeIdx >= 0 && busBtns[activeIdx]) {
        busBtns[activeIdx].scrollIntoView({ block: 'nearest' });
      }
    }
    const syncModel = () => {
      if (modelEl) cName.textContent = modelEl.textContent || 'Siddhivinayak';
      if (numEl) cCounter.textContent = (numEl.textContent || '01 / 10').split('·')[0].trim();
      syncBusActive();
    };
    if (modelEl) new MutationObserver(syncModel).observe(modelEl, { childList: true, characterData: true, subtree: true });
    new MutationObserver(() => {
      if (dlg.open) {
        const saved = (() => { try { return localStorage.getItem('mp27.selectedCoach'); } catch { return ''; } })();
        if (saved) {
          const sIdx = fleet.findIndex(v => v.id === saved);
          if (sIdx >= 0 && coachSel?.value !== saved) fleetBtnsHost?.children[sIdx]?.click();
        }
        syncGarTab(window.__bpGarTab || 'buses');
        syncModel();
      }
    }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
    syncModel();
  }

  let openLauncherSettings = () => {};
  function setupLauncherSettings() {
    if (document.getElementById('bpLauncherSettings')) return;
    const modal = document.createElement('div');
    modal.id = 'bpLauncherSettings';
    modal.hidden = true;

    const win = document.createElement('div');
    win.className = 'bp-set-win';

    const head = document.createElement('div');
    head.className = 'bp-set-head';
    const hTitle = document.createElement('strong');
    hTitle.textContent = 'SETTINGS';
    const closeBtn = makeSquareBtn('close', 'Close Settings', () => { modal.hidden = true; });
    head.append(hTitle, closeBtn);

    const side = document.createElement('div');
    side.className = 'bp-set-side';
    const body = document.createElement('div');
    body.className = 'bp-set-body';

    const prefs = loadLauncherPrefs();
    let draft = { ...prefs };

    const makeSegGroup = (label, key, opts) => {
      const wrap = document.createElement('div');
      wrap.className = 'bp-seg-field';
      const lbl = document.createElement('span');
      lbl.className = 'bp-seg-label';
      lbl.textContent = label;
      const bar = document.createElement('div');
      bar.className = 'bp-seg-bar';
      const bs = [];
      const sync = () => bs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(draft[key]))));
      opts.forEach(([v, t]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.v = v;
        b.textContent = t;
        b.onclick = () => { draft[key] = v; sync(); };
        bs.push(b);
        bar.append(b);
      });
      sync();
      wrap.append(lbl, bar);
      return wrap;
    };

    const makeSlider = (label, key, min, max, unit) => {
      const row = document.createElement('div');
      row.className = 'bp-slider-row';
      const lbl = document.createElement('span');
      lbl.className = 'bp-seg-label';
      lbl.textContent = label;
      const wrap = document.createElement('div');
      wrap.className = 'bp-slider-wrap';
      const inp = document.createElement('input');
      inp.type = 'range';
      inp.min = min;
      inp.max = max;
      inp.value = draft[key];
      const out = document.createElement('span');
      out.className = 'bp-slider-val';
      const sync = () => {
        out.textContent = inp.value + unit;
        const pct = ((inp.value - min) / (max - min)) * 100;
        inp.style.setProperty('--fill', pct.toFixed(1) + '%');
      };
      inp.oninput = () => { draft[key] = inp.value; sync(); };
      sync();
      wrap.append(inp, out);
      row.append(lbl, wrap);
      return row;
    };

    let activeTab = 'graphics';
    const tabs = [
      ['graphics', 'monitor', 'Graphics'],
      ['controls', 'wheel', 'Controls'],
      ['vehicle', 'bus', 'Vehicle'],
      ['audio', 'volume', 'Audio'],
      ['daynight', 'sunMoon', 'Day & night']
    ];
    const sideBtns = [];
    const renderBody = () => {
      body.replaceChildren();
      const grid = document.createElement('div');
      grid.className = 'bp-seg-grid';
      if (activeTab === 'graphics') {
        grid.append(
          makeSegGroup('QUALITY LEVEL', 'quality', [['0', 'Low'], ['3', 'Medium'], ['1', 'High']]),
          makeSegGroup('FRAME RATE', 'fps', [['30', '30'], ['60', '60']]),
          makeSegGroup('SHADOWS', 'shadows', [['0', 'Low'], ['1', 'High']]),
          makeSegGroup('SCREEN', 'screen', [['wide', 'Landscape'], ['upright', 'Portrait']])
        );
        body.append(grid, makeSlider('RESOLUTION SCALE', 'scale', 60, 100, ' %'));
      } else if (activeTab === 'controls') {
        grid.append(
          makeSegGroup('STEERING MODE', 'steering', [['wheel', 'Touch Wheel'], ['buttons', 'Touch Arrows']]),
          makeSegGroup('STEERING ASSIST', 'assist', [['0', 'Off'], ['1', 'Light'], ['2', 'Centering']]),
          makeSegGroup('VIBRATION', 'haptic', [['1', 'On'], ['0', 'Off']])
        );
        body.append(grid);
      } else if (activeTab === 'vehicle') {
        grid.append(
          makeSegGroup('TRANSMISSION', 'trans', [['Automatic', 'Automatic'], ['Manual', 'Manual']])
        );
        body.append(grid);
      } else if (activeTab === 'audio') {
        grid.append(
          makeSegGroup('SOUND', 'sound', [['1', 'On'], ['0', 'Off']])
        );
        body.append(grid, makeSlider('MASTER VOLUME', 'volume', 0, 100, ' %'));
      } else {
        grid.append(
          makeSegGroup('LIGHT & WEATHER', 'weather', [['day', 'Day'], ['sunset', 'Sunset'], ['night', 'Night'], ['rain', 'Rain']])
        );
        body.append(grid);
      }
    };

    tabs.forEach(([id, ico, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.t = id;
      b.append(makeIcon(ico, 'bp-icon bp-icon-sm'), document.createTextNode(label));
      b.onclick = () => {
        activeTab = id;
        sideBtns.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.t === id)));
        renderBody();
      };
      sideBtns.push(b);
      side.append(b);
    });

    const foot = document.createElement('div');
    foot.className = 'bp-set-foot';
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'bp-btn-dark';
    resetBtn.textContent = 'Reset';
    resetBtn.onclick = () => {
      localStorage.removeItem('mp27.uiPrefs');
      draft = loadLauncherPrefs();
      renderBody();
    };
    const applyBtn = document.createElement('button');
    applyBtn.type = 'button';
    applyBtn.className = 'bp-btn-amber';
    applyBtn.textContent = 'Apply';
    applyBtn.onclick = () => {
      for (const [k, v] of Object.entries(draft)) saveLauncherPref(k, v);
      modal.hidden = true;
    };
    foot.append(resetBtn, applyBtn);

    win.append(head, side, body, foot);
    modal.append(win);
    document.body.append(modal);

    openLauncherSettings = () => {
      sideBtns.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.t === activeTab)));
      renderBody();
      modal.hidden = false;
    };
  }

  /* ==============================================================
     PART B: GAME RUNTIME (/game/index.html) - Autostart, 3D Garage & Settings
     ============================================================== */
  function syncGameWithLauncherPrefs() {
    const prefs = loadLauncherPrefs();
    const map = [
      ['quality', prefs.quality],
      ['screen40', prefs.screen],
      ['method', prefs.steering],
      ['assist', prefs.assist],
      ['haptic', prefs.haptic],
      ['trans', prefs.trans],
      ['conditions', prefs.weather],
      ['sound', prefs.sound]
    ];
    for (const [id, val] of map) {
      const el = document.getElementById(id);
      if (el && val && el.value !== val) {
        el.value = val;
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    const skinMap = {
      'Marigold': { paint: '#f45421' },
      'Peacock': { paint: '#01958a' },
      'Crimson': { paint: '#ab1237' },
      'Cobalt': { paint: '#2057bd' },
      'Arctic white': { falcon: 'white' }
    };
    const sk = skinMap[prefs.skin];
    if (sk?.paint) {
      const p = document.getElementById('paint');
      if (p) { p.value = sk.paint; p.dispatchEvent(new Event('change', { bubbles: true })); }
    }
    if (sk?.falcon) {
      const f = document.getElementById('falconScheme');
      if (f) { f.value = sk.falcon; f.dispatchEvent(new Event('change', { bubbles: true })); }
    }
  }

  function handleAutoLaunchAndReturnHome() {
    const returnToMainHome = () => {
      try {
        if (window.frameElement && window.frameElement.id === 'stage40' && window.parent && window.parent !== window) {
          window.parent.history.back();
        } else {
          location.href = '../';
        }
      } catch {
        location.href = '../';
      }
    };
    const home8 = document.getElementById('home8');
    const home29 = document.getElementById('home29');
    if (home8) home8.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); returnToMainHome(); }, true);
    if (home29) home29.addEventListener('click', e => { e.preventDefault(); e.stopImmediatePropagation(); returnToMainHome(); }, true);

    if (!autoParam) return;
    const loadingEl = document.getElementById('loading');
    const statusEl = document.getElementById('status');
    if (statusEl) statusEl.textContent = autoParam === 'career' ? 'Opening Driver Career…' : 'Starting your drive…';

    let fired = false;
    const tryStart = () => {
      if (fired) return true;
      const start6 = document.getElementById('start6');
      const ready = loadingEl?.hidden && typeof start6?.onclick === 'function';
      if (!ready) return false;
      fired = true;
      const opening = document.getElementById('opening6');
      if (opening) opening.hidden = true;
      if (autoParam === 'career') {
        const mapParam = new URLSearchParams(location.search).get('map');
        const cont = document.getElementById('continue11');
        if (!mapParam && cont && !cont.hidden) cont.click();
        else document.getElementById('careerHome8')?.click();
        if (mapParam) {
          setTimeout(() => {
            const findBox = document.querySelector('#desk81 .cdFind15');
            if (!findBox) return;
            const tokens = mapParam.split(/[→–—·,]/).map(s => s.trim()).filter(s => s.length >= 3);
            for (const tok of tokens) {
              findBox.value = tok;
              findBox.dispatchEvent(new Event('input', { bubbles: true }));
              const hasDuty = [...document.querySelectorAll('#desk81 .cdRoster button, #list81 button')].some(b => !b.hidden && b.offsetParent !== null);
              if (hasDuty) break;
              findBox.value = '';
              findBox.dispatchEvent(new Event('input', { bubbles: true }));
            }
          }, 120);
        }
      } else if (autoParam === 'garage') {
        document.getElementById('garage9')?.click();
      } else {
        start6.click();
      }
      setTimeout(() => document.documentElement.classList.remove('bp-autostart'), 250);
      return true;
    };

    const timer = setInterval(() => {
      if (tryStart()) clearInterval(timer);
    }, 60);
    setTimeout(() => clearInterval(timer), 30000);
  }

  function setupGameHome() {
    syncGameWithLauncherPrefs();
    handleAutoLaunchAndReturnHome();

    const opening = document.getElementById('opening6');
    if (!opening || opening.dataset.bpRefReady || autoParam) return;
    opening.dataset.bpRefReady = '1';

    const banner = opening.querySelector('.banner8');
    const { bar: topBar, wAmt, rTxt } = buildCleanTopBar('bpHomeTopBar', {
      onRouteClick: () => document.getElementById('choose6')?.click(),
      rightButtons: [
        makeSquareBtn('save', 'Load Saved Trip', () => {
          const res = document.getElementById('resume6');
          if (res && !res.hidden) res.click();
          else document.getElementById('settings9')?.click();
        }),
        makeSquareBtn('globe', 'Language', () => document.getElementById('lang9')?.click())
      ]
    });
    if (banner) banner.append(topBar);

    const qRoute = document.getElementById('quickRoute12');
    const syncTop = () => {
      const s = readDriverStats();
      if (wAmt) wAmt.textContent = s.funds;
      if (rTxt) rTxt.textContent = s.routeText;
    };
    if (qRoute) qRoute.addEventListener('change', syncTop);

    const bottom = document.createElement('div');
    bottom.className = 'bp-home-bottom';
    const stack = document.createElement('div');
    stack.className = 'bp-home-stack';

    const playBtn = document.createElement('button');
    playBtn.type = 'button';
    playBtn.className = 'bp-play-cta';
    const playTxt = document.createElement('div');
    const pStrong = document.createElement('strong');
    pStrong.textContent = 'PLAY';
    const pSmall = document.createElement('small');
    pSmall.textContent = 'START DRIVE';
    playTxt.append(pStrong, pSmall);
    playBtn.append(makeIcon('wheel', 'bp-icon-xl'), playTxt);
    playBtn.onclick = () => document.getElementById(opening.classList.contains('duty8') ? 'start6' : 'launchCar8')?.click();

    const careerBtn = document.createElement('button');
    careerBtn.type = 'button';
    careerBtn.className = 'bp-wide-btn';
    careerBtn.append(makeIcon('trophy', 'bp-icon'), document.createTextNode('Career'));
    careerBtn.onclick = () => {
      const cont = document.getElementById('continue11');
      if (cont && !cont.hidden) cont.click();
      else document.getElementById('careerHome8')?.click();
    };

    const tri = document.createElement('div');
    tri.className = 'bp-home-tri';
    const makeTile = (icon, label, fn) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bp-tile-btn';
      b.append(makeIcon(icon, 'bp-icon'), document.createTextNode(label));
      b.onclick = fn;
      return b;
    };
    tri.append(
      makeTile('garage', 'Garage', () => { window.__bpGarageTab = 'buses'; document.getElementById('garage9')?.click(); }),
      makeTile('paint', 'Customize', () => { window.__bpGarageTab = 'skins'; document.getElementById('garage9')?.click(); }),
      makeTile('route', 'Routes', () => document.getElementById('choose6')?.click())
    );
    stack.append(playBtn, careerBtn, tri);

    const utils = document.createElement('div');
    utils.className = 'bp-home-utils';
    utils.append(
      makeSquareBtn('car', 'Switch Bus / Car', () => {
        const isBus = opening.classList.contains('duty8');
        document.getElementById(isBus ? 'solo8' : 'duty8')?.click();
      }, 'bp-danger'),
      makeSquareBtn('help', 'Mobile Controls', () => {
        document.getElementById('settings9')?.click();
        setTimeout(() => document.querySelector('#overlay nav button[data-tab="pad"]')?.click(), 60);
      }),
      makeSquareBtn('sliders', 'Settings', () => document.getElementById('settings9')?.click())
    );

    bottom.append(stack, utils);
    opening.append(bottom);
  }

  function setupGameGarage() {
    const showroomCanvas = document.getElementById('showroom');
    if (!showroomCanvas || document.getElementById('bpGarageOverlay')) return;

    const wrap = document.createElement('div');
    wrap.id = 'bpGarageOverlay';
    wrap.hidden = showroomCanvas.hidden;

    const sendGarageKey = (key, code) => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key, code: code || key, bubbles: true, cancelable: true }));
    };

    const { bar: topBar, wAmt } = buildCleanTopBar('bpGarTopBar', {
      minimal: true,
      rightButtons: [makeSquareBtn('close', 'Close Garage', () => sendGarageKey('Escape', 'Escape'))]
    });
    const main = document.createElement('div');
    main.className = 'bp-gar-main';

    const switcher = document.createElement('div');
    switcher.className = 'bp-gar-switcher';
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'bp-gar-arrow';
    prevBtn.textContent = '‹';
    prevBtn.onclick = () => { sendGarageKey('a', 'KeyA'); setTimeout(syncCoachLabel, 60); };

    const labelBox = document.createElement('div');
    labelBox.className = 'bp-gar-label';
    const cName = document.createElement('strong');
    cName.textContent = 'Siddhivinayak';
    const cCounter = document.createElement('small');
    cCounter.textContent = '1 / 10';
    labelBox.append(cName, cCounter);

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'bp-gar-arrow';
    nextBtn.textContent = '›';
    nextBtn.onclick = () => { sendGarageKey('d', 'KeyD'); setTimeout(syncCoachLabel, 60); };
    switcher.append(prevBtn, labelBox, nextBtn);

    const panel = document.createElement('aside');
    panel.className = 'bp-gar-panel';
    const tabsRow = document.createElement('div');
    tabsRow.className = 'bp-gar-tabs';
    const seg = document.createElement('div');
    seg.className = 'bp-gar-tabs-seg';
    const tabBuses = document.createElement('button');
    tabBuses.type = 'button';
    tabBuses.textContent = 'Buses';
    tabBuses.setAttribute('aria-pressed', 'true');
    const tabSkins = document.createElement('button');
    tabSkins.type = 'button';
    tabSkins.textContent = 'Skins';
    tabSkins.setAttribute('aria-pressed', 'false');
    seg.append(tabBuses, tabSkins);
    tabsRow.append(seg);

    const tripBus = document.getElementById('tripBus');
    const fleetOpts = tripBus ? [...tripBus.options] : [];
    let gIndex = 0;

    const busesBox = document.createElement('div');
    busesBox.className = 'bp-skin-list';
    const gBusBtns = [];
    fleetOpts.forEach((opt, targetIdx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bp-skin-btn';
      b.textContent = opt.textContent;
      b.setAttribute('aria-pressed', String(targetIdx === 0));
      b.onclick = () => {
        const diff = targetIdx - gIndex;
        if (diff !== 0) {
          const steps = Math.abs(diff);
          const key = diff > 0 ? ['d', 'KeyD'] : ['a', 'KeyA'];
          for (let k = 0; k < steps; k++) sendGarageKey(key[0], key[1]);
        }
        gIndex = targetIdx;
        gBusBtns.forEach((x, idx) => x.setAttribute('aria-pressed', String(idx === gIndex)));
        setTimeout(syncCoachLabel, 80);
      };
      gBusBtns.push(b);
      busesBox.append(b);
    });

    const skinsBox = document.createElement('div');
    skinsBox.className = 'bp-skin-list';
    skinsBox.hidden = true;
    const paintSel = document.getElementById('paint');
    const falconSel = document.getElementById('falconScheme');
    const skinPresets = [
      { label: 'Default skin', apply: () => document.getElementById('clearBrand')?.click() },
      { label: 'Marigold', color: '#f45421' },
      { label: 'Peacock', color: '#01958a' },
      { label: 'Crimson', color: '#ab1237' },
      { label: 'Cobalt', color: '#2057bd' },
      { label: 'Arctic white', falcon: 'white' }
    ];
    const skinBtns = [];
    skinPresets.forEach((s, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bp-skin-btn';
      b.textContent = s.label;
      b.setAttribute('aria-pressed', String(idx === 0));
      b.onclick = () => {
        skinBtns.forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        saveLauncherPref('skin', s.label);
        if (s.apply) s.apply();
        if (s.color && paintSel) { paintSel.value = s.color; paintSel.dispatchEvent(new Event('change', { bubbles: true })); }
        if (s.falcon && falconSel) { falconSel.value = s.falcon; falconSel.dispatchEvent(new Event('change', { bubbles: true })); }
      };
      skinBtns.push(b);
      skinsBox.append(b);
    });

    const importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.className = 'bp-gar-foot-btn';
    importBtn.textContent = 'Import PNG / WebP Skin';
    importBtn.hidden = true;
    importBtn.onclick = () => document.getElementById('brandFile')?.click();

    const setGarTab = tab => {
      const isSkins = tab === 'skins';
      tabBuses.setAttribute('aria-pressed', String(!isSkins));
      tabSkins.setAttribute('aria-pressed', String(isSkins));
      busesBox.hidden = isSkins;
      skinsBox.hidden = !isSkins;
      importBtn.hidden = !isSkins;
    };
    tabBuses.onclick = () => setGarTab('buses');
    tabSkins.onclick = () => setGarTab('skins');

    const div = document.createElement('div');
    div.className = 'bp-gar-divider';
    const selectBtn = document.createElement('button');
    selectBtn.type = 'button';
    selectBtn.className = 'bp-gar-foot-btn bp-gar-drive-btn';
    selectBtn.textContent = 'Select Bus';
    selectBtn.onclick = () => sendGarageKey('Enter', 'Enter');
    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'bp-gar-foot-btn';
    backBtn.textContent = 'Back';
    backBtn.onclick = () => sendGarageKey('Escape', 'Escape');

    panel.append(tabsRow, busesBox, skinsBox, importBtn, div, selectBtn, backBtn);
    main.append(switcher, panel);
    wrap.append(topBar, main);
    document.body.append(wrap);

    function syncCoachLabel() {
      const s = readDriverStats();
      if (wAmt) wAmt.textContent = s.funds;
      const cn = document.getElementById('coachName9')?.textContent?.trim();
      const idx = fleetOpts.findIndex(o => cn && o.textContent.toLowerCase().includes(cn.toLowerCase()));
      if (idx >= 0) gIndex = idx;
      cName.textContent = cn || 'Siddhivinayak';
      cCounter.textContent = (gIndex + 1) + ' / ' + Math.max(10, fleetOpts.length);
      gBusBtns.forEach((x, bIdx) => x.setAttribute('aria-pressed', String(bIdx === gIndex)));
    }

    const syncVisibility = () => {
      wrap.hidden = showroomCanvas.hidden;
      if (!wrap.hidden) {
        setGarTab(window.__bpGarageTab || 'buses');
        syncCoachLabel();
      }
    };
    new MutationObserver(syncVisibility).observe(showroomCanvas, { attributes: true, attributeFilter: ['hidden'] });
    const cNameEl = document.getElementById('coachName9');
    if (cNameEl) new MutationObserver(syncCoachLabel).observe(cNameEl, { childList: true, characterData: true, subtree: true });
  }

  function buildSegmentedFromSelect(selectId, labelText, overrides) {
    const sel = document.getElementById(selectId);
    if (!sel) return null;
    const field = document.createElement('div');
    field.className = 'bp-seg-field';
    const lbl = document.createElement('span');
    lbl.className = 'bp-seg-label';
    lbl.textContent = labelText;
    const bar = document.createElement('div');
    bar.className = 'bp-seg-bar';

    const items = overrides || [...sel.options].map(o => ({ val: o.value, text: o.textContent.split('·')[0].trim() }));
    const btns = [];
    const sync = () => btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.val === sel.value)));
    items.forEach(item => {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.val = item.val;
      b.textContent = item.text;
      b.onclick = () => {
        sel.value = item.val;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        sync();
      };
      btns.push(b);
      bar.append(b);
    });
    sel.addEventListener('change', sync);
    sync();
    field.append(lbl, bar);
    return field;
  }

  function setupGameSettingsModal() {
    const overlay = document.getElementById('overlay');
    if (!overlay || overlay.dataset.bpRefReady) return;
    overlay.dataset.bpRefReady = '1';

    const mainEl = overlay.querySelector('main');
    const deskHead = overlay.querySelector('.deskHead81');
    if (mainEl && deskHead && deskHead.parentElement !== mainEl) mainEl.prepend(deskHead);

    const titleEl = document.getElementById('title');
    if (titleEl) titleEl.textContent = 'SETTINGS';
    const dismissBtn = document.getElementById('dismiss');
    if (dismissBtn) dismissBtn.replaceChildren(makeIcon('close', 'bp-icon'));

    const navMap = {
      drive: ['monitor', 'Graphics'],
      pad: ['wheel', 'Controls'],
      map: ['map', 'Routes'],
      mix: ['volume', 'Audio']
    };
    overlay.querySelectorAll('nav button').forEach(btn => {
      if (btn.dataset.act === 'tab') {
        btn.replaceChildren(makeIcon('bus', 'bp-icon bp-icon-sm'), document.createTextNode('Garage'));
        return;
      }
      const cfg = navMap[btn.dataset.tab];
      if (cfg) btn.replaceChildren(makeIcon(cfg[0], 'bp-icon bp-icon-sm'), document.createTextNode(cfg[1]));
    });

    const drive = document.getElementById('drive');
    if (drive && !document.getElementById('bpSegGraphics')) {
      const segGrid = document.createElement('div');
      segGrid.id = 'bpSegGraphics';
      segGrid.className = 'bp-seg-grid';
      [
        buildSegmentedFromSelect('quality', 'Quality Level', [{ val: '0', text: 'Low' }, { val: '3', text: 'Medium' }, { val: '1', text: 'High' }, { val: '2', text: 'Ultra' }]),
        buildSegmentedFromSelect('density', 'Traffic Density', [{ val: '0', text: 'Empty' }, { val: '10', text: 'Light' }, { val: '22', text: 'Normal' }, { val: '28', text: 'Busy' }]),
        buildSegmentedFromSelect('mirrors11', 'Mirrors & Reflection', [{ val: '0', text: 'Low' }, { val: '1', text: 'Balanced' }, { val: '2', text: 'High' }]),
        buildSegmentedFromSelect('autoScale', 'Adaptive Resolution', [{ val: '1', text: 'Auto' }, { val: '0', text: 'Fixed' }]),
        buildSegmentedFromSelect('screen40', 'Screen Orientation', [{ val: 'wide', text: 'Landscape' }, { val: 'upright', text: 'Portrait' }]),
        buildSegmentedFromSelect('trans', 'Transmission', [{ val: 'Automatic', text: 'Automatic' }, { val: 'Manual', text: 'Manual' }]),
        buildSegmentedFromSelect('conditions', 'Day & Night', [{ val: 'day', text: 'Morning' }, { val: 'sunset', text: 'Sunset' }, { val: 'night', text: 'Night' }, { val: 'rain', text: 'Rain' }]),
        buildSegmentedFromSelect('floor9', 'Resolution Scale', [{ val: '.64', text: '64%' }, { val: '.8', text: '80%' }, { val: '.9', text: '90%' }])
      ].forEach(f => f && segGrid.append(f));
      drive.prepend(segGrid);
    }

    const pad = document.getElementById('pad');
    const methodSel = document.getElementById('method');
    if (pad && methodSel && !document.getElementById('bpMobileCtrlGrid')) {
      if (methodSel.value !== 'wheel' && methodSel.value !== 'buttons') {
        methodSel.value = 'wheel';
        methodSel.dispatchEvent(new Event('change', { bubbles: true }));
      }
      const cGrid = document.createElement('div');
      cGrid.id = 'bpMobileCtrlGrid';
      cGrid.className = 'bp-seg-grid';
      [
        buildSegmentedFromSelect('method', 'Touch Steering Mode', [{ val: 'wheel', text: 'Touch Wheel' }, { val: 'buttons', text: 'Touch Arrows' }]),
        buildSegmentedFromSelect('assist', 'Steering Assist', [{ val: '0', text: 'Off' }, { val: '1', text: 'Light' }, { val: '2', text: 'Centering' }]),
        buildSegmentedFromSelect('haptic', 'Haptic Vibration', [{ val: '1', text: 'On' }, { val: '0', text: 'Off' }]),
        buildSegmentedFromSelect('driveHand8', 'Wheel Grip', [{ val: 'one', text: 'One Hand' }, { val: 'two', text: 'Two Hands' }])
      ].forEach(f => f && cGrid.append(f));
      pad.prepend(cGrid);
    }

    const fit = document.getElementById('fit');
    if (fit) fit.replaceChildren(makeIcon('maximize', 'bp-icon bp-icon-sm'));
  }

  function initRefUI() {
    if (document.getElementById('art')) setupLauncherHome();
    if (document.getElementById('opening6')) {
      setupGameHome();
      setupGameGarage();
    }
    if (document.getElementById('overlay')) setupGameSettingsModal();
    const cancelBtn = document.getElementById('cancel81');
    if (cancelBtn) cancelBtn.textContent = 'Back';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRefUI, { once: true });
  } else {
    initRefUI();
  }
})();

