'use client';

import { useEffect, useRef } from 'react';

export default function Home() {
  // Refs for DOM elements
  const canvasRef = useRef(null);
  const worldRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const overlayRef = useRef(null);
  const infoRef = useRef(null);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const closeBtnRef = useRef(null);
  const ovBgRef = useRef(null);
  const infoBackRef = useRef(null);
  const infoCloseRef = useRef(null);
  const irNextRef = useRef(null);
  const irNextTxtRef = useRef(null);
  const startBtnRef = useRef(null);
  const uicntRef = useRef(null);
  const ilTagRef = useRef(null);
  const ilTitleRef = useRef(null);
  const ilBodyRef = useRef(null);
  const ilChRef = useRef(null);
  const irLabelRef = useRef(null);
  const irStoryRef = useRef(null);
  const infoArtRef = useRef(null);

  // Mutable state (refs)
  const ox = useRef(0);
  const oy = useRef(0);
  const dragging = useRef(false);
  const didDrag = useRef(false);
  const sX = useRef(0), sY = useRef(0), sOX = useRef(0), sOY = useRef(0);
  const vx = useRef(0), vy = useRef(0);
  const lX = useRef(0), lY = useRef(0), lT = useRef(0);
  const momRaf = useRef(null);
  const snapRaf = useRef(null);
  const wheelTimer = useRef(null);
  const bounceDirX = useRef(0), bounceDirY = useRef(0);
  const sliding = useRef(false);
  const tiltOn = useRef(true);
  const cTX = useRef(0), cTY = useRef(0), tTX = useRef(0), tTY = useRef(0);
  const allWrappers = useRef([]);
  const cardMeta = useRef(new Map());

  // Carousel state
  const activeSubIdx = useRef(0);

  // Constants
  const CARD_W = 280, CARD_H = 368, GAP_X = 32, GAP_Y = 40;
  const COLS = 9, ROWS = 5;
  const TILE_W = COLS * (CARD_W + GAP_X);
  const TILE_H = ROWS * (CARD_H + GAP_Y);
  const TX = 3, TY = 3;
  const SLOT = 312;
  const totalMain = 20;

  // Data
  const DATA = [
    {tag:"Tokyo · 東京",title:"Morning at Tsukiji",sub:"The market hums before dawn.",label:"質感",story:"Texture and time.",ch:"Ch. 01"},
    {tag:"Kyoto · 京都",title:"Temple in Rain",sub:"Water erases boundaries.",label:"静寂",story:"Stillness and sound.",ch:"Ch. 02"},
    {tag:"Osaka · 大阪",title:"Dotonbori Lights",sub:"A thousand signs compete.",label:"混沌",story:"Chaos as design.",ch:"Ch. 03"},
    {tag:"Nara · 奈良",title:"Deer at Dusk",sub:"They wander like ghosts.",label:"境界",story:"Sacred boundary.",ch:"Ch. 04"},
    {tag:"Hokkaido · 北海道",title:"First Snow",sub:"The island goes white.",label:"空白",story:"Emptiness as fullness.",ch:"Ch. 05"},
    {tag:"Hiroshima · 広島",title:"Peace Dome",sub:"Stubborn fact.",label:"記憶",story:"Memory permanent.",ch:"Ch. 06"},
    {tag:"Shibuya · 渋谷",title:"The Crossing",sub:"Five hundred people.",label:"交差",story:"Intersection as art.",ch:"Ch. 07"},
    {tag:"Nagano · 長野",title:"Snow Monkeys",sub:"Steam rises.",label:"温泉",story:"Heat and belonging.",ch:"Ch. 08"},
    {tag:"Okinawa · 沖縄",title:"Turquoise Shallow",sub:"Unbelievably clear.",label:"透明",story:"Transparency as grace.",ch:"Ch. 09"},
    {tag:"Kanazawa · 金沢",title:"Kenroku Garden",sub:"Six attributes.",label:"庭園",story:"Garden perfection.",ch:"Ch. 10"},
    {tag:"Fukuoka · 福岡",title:"Ramen at Midnight",sub:"Eighteen hours broth.",label:"深夜",story:"Late night country.",ch:"Ch. 11"},
    {tag:"Sendai · 仙台",title:"Tanabata Stars",sub:"Paper wishes.",label:"七夕",story:"Star festival.",ch:"Ch. 12"},
    {tag:"Kobe · 神戸",title:"Harbor Lights",sub:"A port of dreams.",label:"港",story:"Where sea meets city.",ch:"Ch. 13"},
    {tag:"Nagasaki · 長崎",title:"Glover Garden",sub:"Echoes of old trade.",label:"融合",story:"East meets West.",ch:"Ch. 14"},
    {tag:"Kamakura · 鎌倉",title:"Great Buddha",sub:"Serenity in bronze.",label:"悟り",story:"Silence of stone.",ch:"Ch. 15"},
    {tag:"Takayama · 高山",title:"Old Town",sub:"Wooden facades.",label:"古",story:"Echoes of Edo.",ch:"Ch. 16"},
    {tag:"Miyajima · 宮島",title:"Floating Torii",sub:"Tide and time.",label:"神聖",story:"Gate to another world.",ch:"Ch. 17"},
    {tag:"Yokohama · 横浜",title:"Minato Mirai",sub:"Neon future.",label:"未来",story:"City of tomorrow.",ch:"Ch. 18"},
    {tag:"Hakone · 箱根",title:"Lake Ashi",sub:"Reflections of Fuji.",label:"温泉",story:"Relaxation and art.",ch:"Ch. 19"},
    {tag:"Nikko · 日光",title:"Toshogu Shrine",sub:"Carved magnificence.",label:"権現",story:"Power of nature.",ch:"Ch. 20"}
  ];

  const NATURE_IDS = [
    10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,
    30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,
    50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,
    70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,
    90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,
    108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,
    124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,
    140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,
    156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,
    172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,
    188,189,190,191,192,193,194,195,196,197,198,199,200
  ];

  const getImageUrl = (seed) => `https://picsum.photos/id/${NATURE_IDS[seed % NATURE_IDS.length]}/280/368`;

  const SUBCARDS = DATA.map((main, mainIdx) => {
    const subTopics = ["Essence", "Detail", "Vibe", "Secret", "Memory"];
    return subTopics.map((topic, s) => ({
      tag: main.tag,
      title: `${main.title} — ${topic}`,
      sub: main.sub,
      label: main.label + (s+1),
      story: `${main.story} (${topic.toLowerCase()} perspective)`,
      ch: main.ch,
      imageUrl: getImageUrl(mainIdx * 5 + s + 100)
    }));
  });

  const allSubcards = [];
  for (let i = 0; i < DATA.length; i++) {
    allSubcards.push(...SUBCARDS[i]);
  }
  const totalSubcards = allSubcards.length;

  // Helper functions (drag, snap, etc.) remain unchanged
  const setRaw = (x, y) => {
    if (x < -TILE_W * (TX - 1.5)) x += TILE_W;
    if (x > -TILE_W * 0.5) x -= TILE_W;
    if (y < -TILE_H * (TY - 1.5)) y += TILE_H;
    if (y > -TILE_H * 0.5) y -= TILE_H;
    ox.current = x;
    oy.current = y;
    if (worldRef.current) {
      worldRef.current.style.transition = 'none';
      worldRef.current.style.transform = `translate3d(${ox.current}px,${oy.current}px,0)`;
    }
  };

  const nearestSnap = () => {
    const stepX = CARD_W + GAP_X;
    const stepY = CARD_H + GAP_Y;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const wcx = -ox.current + cx;
    const wcy = -oy.current + cy;
    const col = Math.round((wcx - CARD_W/2) / stepX);
    const row = Math.round((wcy - CARD_H/2) / stepY);
    const snapWCX = col * stepX + CARD_W/2;
    const snapWCY = row * stepY + CARD_H/2;
    return { x: -(snapWCX - cx), y: -(snapWCY - cy) };
  };

  const startSnapAnimation = () => {
    if (snapRaf.current) cancelAnimationFrame(snapRaf.current);
    const target = nearestSnap();
    const startX = ox.current, startY = oy.current;
    const deltaX = target.x - startX, deltaY = target.y - startY;
    const dist = Math.hypot(deltaX, deltaY);
    if (dist < 0.3) { setRaw(target.x, target.y); return; }

    let dirX = bounceDirX.current, dirY = bounceDirY.current;
    if (Math.hypot(dirX, dirY) < 0.01) {
      dirX = deltaX / dist;
      dirY = deltaY / dist;
    }

    let dx = startX - target.x, dy = startY - target.y;
    const pushStrength = Math.min(12, dist * 0.1);
    let svx = dirX * pushStrength, svy = dirY * pushStrength;
    const k = 200, c = 26;
    let prevTime = null;

    const animate = (now) => {
      if (!prevTime) prevTime = now;
      const dt = Math.min(0.016, (now - prevTime) / 1000);
      prevTime = now;
      if (dt <= 0) { snapRaf.current = requestAnimationFrame(animate); return; }
      const ax = -k * dx - c * svx;
      const ay = -k * dy - c * svy;
      svx += ax * dt;
      svy += ay * dt;
      dx += svx * dt;
      dy += svy * dt;
      setRaw(target.x + dx, target.y + dy);
      if (Math.abs(dx) < 0.25 && Math.abs(dy) < 0.25 && Math.abs(svx) < 0.25 && Math.abs(svy) < 0.25) {
        setRaw(target.x, target.y);
        snapRaf.current = null;
        return;
      }
      snapRaf.current = requestAnimationFrame(animate);
    };
    snapRaf.current = requestAnimationFrame(animate);
  };

  const startMomentum = () => {
    if (momRaf.current) cancelAnimationFrame(momRaf.current);
    const speed = Math.hypot(vx.current, vy.current);
    if (speed > 0.1) {
      bounceDirX.current = vx.current / speed;
      bounceDirY.current = vy.current / speed;
    }
    const decay = 0.955;
    const step = () => {
      vx.current *= decay;
      vy.current *= decay;
      if (Math.abs(vx.current) < 0.2 && Math.abs(vy.current) < 0.2) {
        momRaf.current = null;
        startSnapAnimation();
        return;
      }
      setRaw(ox.current + vx.current, oy.current + vy.current);
      momRaf.current = requestAnimationFrame(step);
    };
    momRaf.current = requestAnimationFrame(step);
  };

  // Carousel functions
  const makeCarouselSlot = (subcard, isHalfLeft = false, isHalfRight = false) => {
    const div = document.createElement('div');
    if (isHalfLeft) {
      div.className = 'cs cs-half cs-half-left';
      div.innerHTML = `<div class="cs-inner"><img src="${subcard.imageUrl}" alt="${subcard.title}"></div>`;
    } else if (isHalfRight) {
      div.className = 'cs cs-half cs-half-right';
      div.innerHTML = `<div class="cs-inner"><img src="${subcard.imageUrl}" alt="${subcard.title}"></div>`;
    } else {
      div.className = 'ov-wrap cs cs-full';
      div.innerHTML = `<div class="ov-card"><img src="${subcard.imageUrl}" alt="${subcard.title}"></div><div class="ov-title">${subcard.title}</div>`;
      div.addEventListener('click', (e) => {
        e.stopPropagation();
        showInfoForSubcard(subcard);
      });
    }
    return div;
  };

  function buildTrack() {
    const track = trackRef.current;
    track.innerHTML = '';
    track.style.transition = 'none';
    track.style.transform = 'translateX(0)';

    const idx = activeSubIdx.current;
    const total = totalSubcards;

    track.appendChild(makeCarouselSlot(allSubcards[(idx - 2 + total) % total], true, false));
    track.appendChild(makeCarouselSlot(allSubcards[(idx - 1 + total) % total], false, false));
    track.appendChild(makeCarouselSlot(allSubcards[idx], false, false));
    track.appendChild(makeCarouselSlot(allSubcards[(idx + 1 + total) % total], false, false));
    track.appendChild(makeCarouselSlot(allSubcards[(idx + 2 + total) % total], false, true));

    for (let i = 0; i < track.children.length; i++) {
      track.children[i].classList.add('cs-visible');
    }
  }

  function slideCarousel(delta) {
    if (sliding.current) return;
    sliding.current = true;
    const btnPrev = prevBtnRef.current;
    const btnNext = nextBtnRef.current;
    btnPrev.disabled = true;
    btnNext.disabled = true;

    const track = trackRef.current;
    const move = delta * (-SLOT);
    track.style.transition = 'transform 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    track.style.transform = `translateX(${move}px)`;

    const onEnd = () => {
      track.removeEventListener('transitionend', onEnd);
      activeSubIdx.current = (activeSubIdx.current + delta + totalSubcards) % totalSubcards;
      track.style.transition = 'none';
      track.style.transform = 'translateX(0)';
      const idx = activeSubIdx.current;
      const total = totalSubcards;
      track.innerHTML = '';
      track.appendChild(makeCarouselSlot(allSubcards[(idx - 2 + total) % total], true, false));
      track.appendChild(makeCarouselSlot(allSubcards[(idx - 1 + total) % total], false, false));
      track.appendChild(makeCarouselSlot(allSubcards[idx], false, false));
      track.appendChild(makeCarouselSlot(allSubcards[(idx + 1 + total) % total], false, false));
      track.appendChild(makeCarouselSlot(allSubcards[(idx + 2 + total) % total], false, true));
      for (let i = 0; i < track.children.length; i++) {
        track.children[i].classList.add('cs-visible');
      }
      sliding.current = false;
      btnPrev.disabled = false;
      btnNext.disabled = false;
    };
    track.addEventListener('transitionend', onEnd, { once: true });
  }

  const showThree = (mainIdx) => {
    const firstSubIdx = mainIdx * 5;
    activeSubIdx.current = firstSubIdx + 2;
    tiltOn.current = false;
    tTX.current = 0; tTY.current = 0;
    stageRef.current.style.opacity = '0';
    stageRef.current.style.pointerEvents = 'none';
    buildTrack();
    overlayRef.current.classList.add('on');
    const items = trackRef.current.children;
    for (let i = 0; i < items.length; i++) items[i].classList.remove('cs-visible');
    requestAnimationFrame(() => {
      setTimeout(() => { if (items[2]) items[2].classList.add('cs-visible'); }, 80);
      setTimeout(() => { if (items[1]) items[1].classList.add('cs-visible'); if (items[3]) items[3].classList.add('cs-visible'); }, 200);
      setTimeout(() => { if (items[0]) items[0].classList.add('cs-visible'); if (items[4]) items[4].classList.add('cs-visible'); }, 380);
    });
  };

  const showInfoForSubcard = (subcard) => {
    ilTagRef.current.textContent = subcard.tag;
    ilTitleRef.current.textContent = subcard.title;
    ilBodyRef.current.textContent = subcard.sub;
    ilChRef.current.textContent = subcard.ch;
    irLabelRef.current.textContent = subcard.label;
    irStoryRef.current.textContent = subcard.story;
    infoArtRef.current.innerHTML = `<img src="${subcard.imageUrl}" alt="${subcard.title}">`;
    infoRef.current.classList.add('on');
  };

  const closeAll = () => {
    overlayRef.current.classList.remove('on');
    infoRef.current.classList.remove('on');
    tiltOn.current = true;
    stageRef.current.style.opacity = '';
    stageRef.current.style.pointerEvents = '';
    sliding.current = false;
    prevBtnRef.current.disabled = false;
    nextBtnRef.current.disabled = false;
    if (trackRef.current.children.length) {
      for (let i = 0; i < trackRef.current.children.length; i++) {
        trackRef.current.children[i].classList.add('cs-visible');
      }
    }
    setTimeout(() => { startSnapAnimation(); }, 50);
  };

  const closeInfo = () => {
    infoRef.current.classList.remove('on');
  };

  const getScreenTilt = (worldCx) => {
    const scx = worldCx + ox.current;
    const centerX = window.innerWidth / 2;
    const slotOffset = (scx - centerX) / (CARD_W + GAP_X);
    const clamped = Math.max(-3, Math.min(3, slotOffset));
    return -clamped * 16;
  };

  const tiltLoop = () => {
    if (tiltOn.current) {
      cTX.current += (tTX.current - cTX.current) * 0.28;
      cTY.current += (tTY.current - cTY.current) * 0.28;
    } else {
      cTX.current += (0 - cTX.current) * 0.1;
      cTY.current += (0 - cTY.current) * 0.1;
    }
    for (const w of allWrappers.current) {
      const m = cardMeta.current.get(w);
      if (!m) continue;
      const st = getScreenTilt(m.worldCx);
      w.style.transform = `rotateX(${cTX.current.toFixed(2)}deg) rotateY(${(cTY.current + st).toFixed(2)}deg)`;
    }
    requestAnimationFrame(tiltLoop);
  };

  const setClip = () => {
    const vh = window.innerHeight;
    const vis = CARD_H/2 + GAP_Y + CARD_H + GAP_Y + CARD_H/2;
    const clip = Math.max(0, (vh - vis) / 2);
    stageRef.current.style.clipPath = `inset(${clip}px 0 ${clip}px 0)`;
  };

  // Dots animation
  const initDots = (canvas, ctx, w, h) => {
    const sp = 24;
    const dots = [];
    for (let x = sp/2; x < w; x += sp) {
      for (let y = sp/2; y < h; y += sp) {
        dots.push({ ox: x, oy: y });
      }
    }
    const curOff = dots.map(() => ({ dx: 0, dy: 0 }));
    const tgtOff = dots.map(() => ({ dx: 0, dy: 0 }));
    let mX = -1000, mY = -1000, hasMouse = false;
    const REP = 140, MAX_O = 45, LERP_D = 0.18;

    const updateTgt = () => {
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        const dx = d.ox - mX, dy = d.oy - mY;
        const dist = Math.hypot(dx, dy);
        if (hasMouse && dist < REP) {
          const s = 1 - dist / REP;
          const a = Math.atan2(dy, dx);
          const m = s * MAX_O;
          tgtOff[i].dx = Math.cos(a) * m;
          tgtOff[i].dy = Math.sin(a) * m;
        } else {
          tgtOff[i].dx = 0;
          tgtOff[i].dy = 0;
        }
      }
    };

    const animateDots = () => {
      for (let i = 0; i < dots.length; i++) {
        curOff[i].dx += (tgtOff[i].dx - curOff[i].dx) * LERP_D;
        curOff[i].dy += (tgtOff[i].dy - curOff[i].dy) * LERP_D;
      }
      ctx.fillStyle = '#080704';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(200,200,200,0.4)';
      for (let i = 0; i < dots.length; i++) {
        ctx.beginPath();
        ctx.arc(dots[i].ox + curOff[i].dx, dots[i].oy + curOff[i].dy, 1, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(animateDots);
    };

    const handleMouseMove = (e) => {
      mX = e.clientX;
      mY = e.clientY;
      hasMouse = true;
      updateTgt();
    };
    const handleMouseLeave = () => {
      hasMouse = false;
      updateTgt();
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    updateTgt();
    animateDots();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  };

  useEffect(() => {
    // Canvas setup
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initDots(canvas, ctx, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    const cleanupDots = initDots(canvas, ctx, canvas.width, canvas.height);

    // World grid setup
    const world = worldRef.current;
    world.style.width = (TILE_W * TX) + 'px';
    world.style.height = (TILE_H * TY) + 'px';

    // Create cards
    for (let ty = 0; ty < TY; ty++) {
      for (let tx = 0; tx < TX; tx++) {
        for (let i = 0; i < COLS * ROWS; i++) {
          const mainIdx = i % totalMain;
          const d = DATA[mainIdx];
          const x = tx * TILE_W + (i % COLS) * (CARD_W + GAP_X);
          const y = ty * TILE_H + Math.floor(i / COLS) * (CARD_H + GAP_Y);
          const card = document.createElement('div');
          card.className = 'card';
          card.style.cssText = `left:${x}px;top:${y}px;`;
          const aw = document.createElement('div');
          aw.className = 'card-artwork-wrapper';
          const ad = document.createElement('div');
          ad.className = 'card-artwork';
          const img = document.createElement('img');
          img.src = getImageUrl(mainIdx * 10 + i);
          img.alt = d.title;
          ad.appendChild(img);
          aw.appendChild(ad);
          card.appendChild(aw);
          const hl = document.createElement('div');
          hl.className = 'card-hover-layer';
          hl.innerHTML = `<div class="hl-kanji">${d.label}</div><div class="hl-location">${d.tag}</div><div class="hl-title">${d.title}</div><div class="hl-divider"></div><div class="hl-sub">${d.sub}</div><div class="hl-circle">⤴</div>`;
          card.appendChild(hl);
          const num = document.createElement('div');
          num.className = 'card-n';
          num.textContent = String(i + 1).padStart(2, '0');
          card.appendChild(num);
          card.addEventListener('click', (function(idx) {
            return function() { if (!didDrag.current) showThree(idx); };
          })(mainIdx));
          world.appendChild(card);
          allWrappers.current.push(aw);
          cardMeta.current.set(aw, { worldCx: x + CARD_W/2 });
        }
      }
    }
    uicntRef.current.textContent = `${totalMain} main topics · 5 subcards each`;

    // Event listeners for drag, etc. (unchanged)
    const stage = stageRef.current;
    const handleMouseDown = (e) => {
      if (overlayRef.current.classList.contains('on')) return;
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
      if (snapRaf.current) cancelAnimationFrame(snapRaf.current);
      if (momRaf.current) cancelAnimationFrame(momRaf.current);
      dragging.current = true;
      didDrag.current = false;
      sX.current = e.clientX;
      sY.current = e.clientY;
      sOX.current = ox.current;
      sOY.current = oy.current;
      lX.current = e.clientX;
      lY.current = e.clientY;
      lT.current = performance.now();
      vx.current = 0;
      vy.current = 0;
      stage.classList.add('dragging');
      e.preventDefault();
    };
    const handleMouseMove = (e) => {
      if (!dragging.current) return;
      const dx = e.clientX - sX.current;
      const dy = e.clientY - sY.current;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) didDrag.current = true;
      const now = performance.now();
      const dt = Math.max(1, now - lT.current);
      vx.current = (e.clientX - lX.current) / dt * 16;
      vy.current = (e.clientY - lY.current) / dt * 16;
      lX.current = e.clientX;
      lY.current = e.clientY;
      lT.current = now;
      setRaw(sOX.current + dx, sOY.current + dy);
    };
    const handleMouseUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      stage.classList.remove('dragging');
      const totalDX = ox.current - sOX.current;
      const totalDY = oy.current - sOY.current;
      const totalLen = Math.hypot(totalDX, totalDY);
      if (totalLen > 0.1) {
        bounceDirX.current = totalDX / totalLen;
        bounceDirY.current = totalDY / totalLen;
      } else {
        const sp = Math.hypot(vx.current, vy.current);
        if (sp > 0.1) {
          bounceDirX.current = vx.current / sp;
          bounceDirY.current = vy.current / sp;
        }
      }
      const speed = Math.hypot(vx.current, vy.current);
      if (didDrag.current && speed > 0.8) {
        startMomentum();
      } else {
        startSnapAnimation();
      }
    };
    stage.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // Touch events
    const handleTouchStart = (e) => {
      if (overlayRef.current.classList.contains('on')) return;
      if (snapRaf.current) cancelAnimationFrame(snapRaf.current);
      if (momRaf.current) cancelAnimationFrame(momRaf.current);
      const t = e.touches[0];
      dragging.current = true;
      didDrag.current = false;
      sX.current = t.clientX;
      sY.current = t.clientY;
      sOX.current = ox.current;
      sOY.current = oy.current;
      lX.current = t.clientX;
      lY.current = t.clientY;
      lT.current = performance.now();
      vx.current = 0;
      vy.current = 0;
    };
    const handleTouchMove = (e) => {
      if (!dragging.current) return;
      const t = e.touches[0];
      const dx = t.clientX - sX.current;
      const dy = t.clientY - sY.current;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) didDrag.current = true;
      const now = performance.now();
      const dt = Math.max(1, now - lT.current);
      vx.current = (t.clientX - lX.current) / dt * 16;
      vy.current = (t.clientY - lY.current) / dt * 16;
      lX.current = t.clientX;
      lY.current = t.clientY;
      lT.current = now;
      setRaw(sOX.current + dx, sOY.current + dy);
    };
    const handleTouchEnd = () => {
      if (!dragging.current) return;
      dragging.current = false;
      const totalDX = ox.current - sOX.current;
      const totalDY = oy.current - sOY.current;
      const totalLen = Math.hypot(totalDX, totalDY);
      if (totalLen > 0.1) {
        bounceDirX.current = totalDX / totalLen;
        bounceDirY.current = totalDY / totalLen;
      } else {
        const sp = Math.hypot(vx.current, vy.current);
        if (sp > 0.1) {
          bounceDirX.current = vx.current / sp;
          bounceDirY.current = vy.current / sp;
        }
      }
      const speed = Math.hypot(vx.current, vy.current);
      if (didDrag.current && speed > 0.8) {
        startMomentum();
      } else {
        startSnapAnimation();
      }
    };
    stage.addEventListener('touchstart', handleTouchStart);
    stage.addEventListener('touchmove', handleTouchMove);
    stage.addEventListener('touchend', handleTouchEnd);

    // Wheel
    const handleWheel = (e) => {
      if (overlayRef.current.classList.contains('on')) return;
      e.preventDefault();
      if (snapRaf.current) cancelAnimationFrame(snapRaf.current);
      if (momRaf.current) cancelAnimationFrame(momRaf.current);
      const dx = e.deltaX * 3.2;
      const dy = e.deltaY * 3.2;
      const len = Math.hypot(dx, dy);
      if (len > 0.1) {
        bounceDirX.current = -dx / len;
        bounceDirY.current = -dy / len;
      }
      vx.current = -dx;
      vy.current = -dy;
      setRaw(ox.current - dx, oy.current - dy);
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => {
        startSnapAnimation();
        wheelTimer.current = null;
      }, 120);
    };
    stage.addEventListener('wheel', handleWheel, { passive: false });

    // Keyboard
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { closeAll(); return; }
      if (overlayRef.current.classList.contains('on')) {
        if (e.key === 'ArrowLeft') slideCarousel(-1);
        else if (e.key === 'ArrowRight') slideCarousel(1);
        return;
      }
      if (snapRaf.current) cancelAnimationFrame(snapRaf.current);
      if (momRaf.current) cancelAnimationFrame(momRaf.current);
      const step = CARD_W + GAP_X;
      if (e.key === 'ArrowLeft') {
        bounceDirX.current = -1; bounceDirY.current = 0;
        vx.current = 10; vy.current = 0;
        setRaw(ox.current + step, oy.current);
      } else if (e.key === 'ArrowRight') {
        bounceDirX.current = 1; bounceDirY.current = 0;
        vx.current = -10; vy.current = 0;
        setRaw(ox.current - step, oy.current);
      } else if (e.key === 'ArrowUp') {
        bounceDirX.current = 0; bounceDirY.current = -1;
        vx.current = 0; vy.current = 10;
        setRaw(ox.current, oy.current + step);
      } else if (e.key === 'ArrowDown') {
        bounceDirX.current = 0; bounceDirY.current = 1;
        vx.current = 0; vy.current = -10;
        setRaw(ox.current, oy.current - step);
      } else return;
      startSnapAnimation();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Tilt mouse move – FIXED: only tilt when mouse is over the stage element
    const handleGlobalMouseMove = (e) => {
      if (overlayRef.current.classList.contains('on')) return;
      if (infoRef.current.classList.contains('on')) return;
      const stageEl = stageRef.current;
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      const isInside = (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom);
      if (isInside) {
        tTX.current = ((e.clientY / window.innerHeight) - 0.5) * -88;
        tTY.current = ((e.clientX / window.innerWidth) - 0.5) * 88;
        tiltOn.current = true;
      } else {
        // Reset tilt when outside stage to avoid unwanted tilt from taskbar/tabs
        tTX.current = 0;
        tTY.current = 0;
        // tiltOn remains true so it can resume when re-entering
      }
    };
    const handleMouseLeaveGlobal = () => {
      tTX.current = 0;
      tTY.current = 0;
      tiltOn.current = true;
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    window.addEventListener('mouseleave', handleMouseLeaveGlobal);

    // Buttons
    startBtnRef.current.addEventListener('click', () => {
      document.getElementById('intro').classList.add('gone');
      initPos();
    });
    prevBtnRef.current.addEventListener('click', () => slideCarousel(-1));
    nextBtnRef.current.addEventListener('click', () => slideCarousel(1));
    closeBtnRef.current.addEventListener('click', closeAll);
    ovBgRef.current.addEventListener('click', closeAll);
    infoBackRef.current.addEventListener('click', closeInfo);
    infoCloseRef.current.addEventListener('click', closeAll);
    irNextRef.current.addEventListener('click', () => {
      const newIdx = (activeSubIdx.current + 1) % totalSubcards;
      activeSubIdx.current = newIdx;
      showInfoForSubcard(allSubcards[newIdx]);
    });
    irNextTxtRef.current.addEventListener('click', () => {
      const newIdx = (activeSubIdx.current + 1) % totalSubcards;
      activeSubIdx.current = newIdx;
      showInfoForSubcard(allSubcards[newIdx]);
    });

    function initPos() {
      setRaw(0, 0);
      const s = nearestSnap();
      setRaw(s.x, s.y);
      setClip();
    }

    initPos();
    window.addEventListener('resize', () => {
      initPos();
      setClip();
    });
    setClip();

    // Start tilt loop
    tiltLoop();

    // Cleanup
    return () => {
      stage.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      stage.removeEventListener('touchstart', handleTouchStart);
      stage.removeEventListener('touchmove', handleTouchMove);
      stage.removeEventListener('touchend', handleTouchEnd);
      stage.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleGlobalMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeaveGlobal);
      window.removeEventListener('resize', resizeCanvas);
      cleanupDots();
      if (momRaf.current) cancelAnimationFrame(momRaf.current);
      if (snapRaf.current) cancelAnimationFrame(snapRaf.current);
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="dotCanvas"></canvas>
      <div id="intro">
        <p className="i-label">Vol. I — Ongoing</p>
        <h1 className="i-title">Art Journal<span className="i-jp">半分の日誌</span></h1>
        <div className="i-rule"></div>
        <p className="i-desc">An infinite grid of artworks &amp; the stories on their reverse.<br />Drag to wander. Click to open.</p>
        <button className="i-btn" ref={startBtnRef}>Begin Exploring</button>
      </div>
      <div id="stage" ref={stageRef}>
        <div id="world" ref={worldRef}></div>
      </div>
      <div id="overlay" ref={overlayRef}>
        <div id="ov-bg" ref={ovBgRef}></div>
        <button id="close-btn" ref={closeBtnRef}>✕</button>
        <div className="carousel-viewport-wide">
          <div className="carousel-track" ref={trackRef}></div>
        </div>
        <div id="nav-buttons">
          <button className="nav-btn" ref={prevBtnRef}>← Prev</button>
          <button className="nav-btn" ref={nextBtnRef}>Next →</button>
        </div>
        <div id="ov-hint">Click a card to read · ← → to browse</div>
      </div>
      <div id="info" ref={infoRef}>
        <div id="info-bg"></div>
        <button id="info-back" ref={infoBackRef}>← Back</button>
        <button id="info-close" ref={infoCloseRef}>✕</button>
        <div id="info-inner">
          <div id="info-left">
            <div className="il-tag" id="il-tag" ref={ilTagRef}></div>
            <div className="il-title" id="il-title" ref={ilTitleRef}></div>
            <div className="il-rule"></div>
            <div className="il-body" id="il-body" ref={ilBodyRef}></div>
            <div className="il-ch" id="il-ch" ref={ilChRef}></div>
          </div>
          <div id="info-card"><div id="info-art" ref={infoArtRef}></div></div>
          <div id="info-right">
            <div className="ir-label" id="ir-label" ref={irLabelRef}></div>
            <div className="ir-story" id="ir-story" ref={irStoryRef}></div>
            <div className="ir-actions">
              <button className="ir-btn" ref={irNextRef}>→</button>
              <span className="ir-btn-txt" ref={irNextTxtRef}>Next story</span>
            </div>
          </div>
        </div>
      </div>
      <div id="ui-top">
        <div className="ui-logo">½ Journal</div>
        <div className="ui-links"><a href="#" className="on">Journal</a><a href="#">Book</a><a href="#">Fuji</a><a href="#">Tunes</a></div>
      </div>
      <div id="ui-bot">
        <div className="ui-cnt" id="uicnt" ref={uicntRef}></div>
        <div className="ui-hint-txt">Hover → 3D · Nature images · Smooth bounce</div>
      </div>
    </>
  );
}
