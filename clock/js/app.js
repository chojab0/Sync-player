/* =========================================================================
   시계 · 앱 — 세계 시계 / 알람 / 스톱워치 / 타이머
   ========================================================================= */
(function () {
  'use strict';

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const Snd = window.ClockSound;
  const pad2 = n => String(n).padStart(2, '0');
  const DAY_FULL = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];   // 반복 목록은 월요일부터

  /* ============================ 저장 ============================ */
  const KEY = 'clock.v1';
  const DEFAULTS = {
    cities: ['seoul', 'newyork', 'london', 'tokyo'],
    alarms: [],
    alarmSound: 'radial',
    timerSound: 'radial',
    recent: [60000, 180000, 300000, 600000],
    swMode: 'digital',
    timerDuration: 300000,
    timerLabel: '타이머',
    wake: { on: false, h: 7, m: 0, sound: 'early-riser' }
  };
  let state = Object.assign({}, DEFAULTS, { cities: DEFAULTS.cities.slice(), alarms: [], recent: DEFAULTS.recent.slice() });

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const o = JSON.parse(raw);
        if (o && typeof o === 'object') state = Object.assign(state, o);
      }
    } catch (e) { /* 저장소를 못 쓰면 기본값으로 */ }
    if (!Array.isArray(state.cities)) state.cities = DEFAULTS.cities.slice();
    if (!Array.isArray(state.alarms)) state.alarms = [];
    if (!Array.isArray(state.recent) || !state.recent.length) state.recent = DEFAULTS.recent.slice();
    // 예전 id(합성음 시절 이름·영어 이름)로 저장된 설정을 지금 목록의 id로 옮긴다
    state.alarmSound = Snd.resolve(state.alarmSound) || 'radial';
    state.timerSound = Snd.resolve(state.timerSound) || 'radial';
    if (typeof state.timerLabel !== 'string' || !state.timerLabel.trim()) state.timerLabel = '타이머';
    state.wake = Object.assign({ on: false, h: 7, m: 0, sound: 'early-riser' }, state.wake || {});
    state.wake.sound = Snd.resolve(state.wake.sound) || 'early-riser';
    state.alarms.forEach(function (a) {
      a.sound = a.sound ? (Snd.resolve(a.sound) || state.alarmSound) : state.alarmSound;
    });
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ============================ 탭 ============================ */
  const TABS = ['world', 'alarm', 'stopwatch', 'timer'];
  function setTab(name) {
    if (TABS.indexOf(name) < 0) name = 'world';
    $$('.seg').forEach(b => {
      const on = b.dataset.tab === name;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.tab').forEach(b => {
      const on = b.dataset.tab === name;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TABS.forEach(t => {
      const scr = document.getElementById('scr-' + t);
      if (!scr) return;
      const on = t === name;
      if (on) { scr.hidden = false; scr.classList.add('on'); }
      else { scr.classList.remove('on'); scr.hidden = true; }
    });
    if (name === 'world') updateWorld(new Date());
    if (name === 'stopwatch') paintStopwatch();
    if (name === 'timer') { paintTimer(); ensureWheelScroll(); }
  }
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));

  /* ============================ 시간 도우미 ============================ */
  const LOCAL_TZ = (function () {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Seoul'; }
    catch (e) { return 'Asia/Seoul'; }
  })();

  const partsCache = new Map();
  function tzFormatter(tz) {
    let f = partsCache.get(tz);
    if (!f) {
      f = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      partsCache.set(tz, f);
    }
    return f;
  }
  function cityParts(tz, d) {
    const p = {};
    tzFormatter(tz).formatToParts(d).forEach(x => { p[x.type] = x.value; });
    let h = parseInt(p.hour, 10); if (h === 24) h = 0;
    return { y: +p.year, mo: +p.month, d: +p.day, h: h, m: +p.minute, s: +p.second };
  }
  const offsetCache = new Map();
  function tzOffsetMin(tz, d) {
    let f = offsetCache.get(tz);
    if (!f) {
      f = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' });
      offsetCache.set(tz, f);
    }
    const name = (f.formatToParts(d).find(p => p.type === 'timeZoneName') || {}).value || 'GMT+00:00';
    const m = /GMT([+-])(\d{1,2}):?(\d{2})?/.exec(name);
    if (!m) return 0;
    return (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3] || '0', 10));
  }
  function offsetText(tz, d) {
    const diff = tzOffsetMin(tz, d) - tzOffsetMin(LOCAL_TZ, d);
    if (diff === 0) return '+0시간';
    const sign = diff > 0 ? '+' : '-';
    const abs = Math.abs(diff);
    const h = Math.floor(abs / 60), m = abs % 60;
    return sign + (m ? h + '시간 ' + m + '분' : h + '시간');
  }
  function dayWord(city, local) {
    const a = Date.UTC(city.y, city.mo - 1, city.d);
    const b = Date.UTC(local.y, local.mo - 1, local.d);
    const diff = Math.round((a - b) / 86400000);
    if (diff === 0) return '오늘';
    if (diff === 1) return '내일';
    if (diff === -1) return '어제';
    return diff > 0 ? diff + '일 뒤' : (-diff) + '일 전';
  }
  function phaseOf(hour) {
    if (hour >= 5 && hour < 7) return 'dawn';
    if (hour >= 7 && hour < 17) return 'day';
    if (hour >= 17 && hour < 20) return 'dusk';
    return 'night';
  }

  /* ============================ 도시 ============================ */
  const CITY_SRC = [
    ['seoul', '서울', 'Seoul', 'Asia/Seoul'],
    ['busan', '부산', 'Busan', 'Asia/Seoul'],
    ['incheon', '인천', 'Incheon', 'Asia/Seoul'],
    ['pyongyang', '평양', 'Pyongyang', 'Asia/Pyongyang'],
    ['tokyo', '도쿄', 'Tokyo', 'Asia/Tokyo'],
    ['osaka', '오사카', 'Osaka', 'Asia/Tokyo'],
    ['sapporo', '삿포로', 'Sapporo', 'Asia/Tokyo'],
    ['fukuoka', '후쿠오카', 'Fukuoka', 'Asia/Tokyo'],
    ['beijing', '베이징', 'Beijing', 'Asia/Shanghai'],
    ['shanghai', '상하이', 'Shanghai', 'Asia/Shanghai'],
    ['hongkong', '홍콩', 'Hong Kong', 'Asia/Hong_Kong'],
    ['taipei', '타이베이', 'Taipei', 'Asia/Taipei'],
    ['singapore', '싱가포르', 'Singapore', 'Asia/Singapore'],
    ['bangkok', '방콕', 'Bangkok', 'Asia/Bangkok'],
    ['hanoi', '하노이', 'Hanoi', 'Asia/Ho_Chi_Minh'],
    ['hochiminh', '호찌민', 'Ho Chi Minh City', 'Asia/Ho_Chi_Minh'],
    ['jakarta', '자카르타', 'Jakarta', 'Asia/Jakarta'],
    ['manila', '마닐라', 'Manila', 'Asia/Manila'],
    ['kualalumpur', '쿠알라룸푸르', 'Kuala Lumpur', 'Asia/Kuala_Lumpur'],
    ['newdelhi', '뉴델리', 'New Delhi', 'Asia/Kolkata'],
    ['mumbai', '뭄바이', 'Mumbai', 'Asia/Kolkata'],
    ['dhaka', '다카', 'Dhaka', 'Asia/Dhaka'],
    ['yangon', '양곤', 'Yangon', 'Asia/Yangon'],
    ['dubai', '두바이', 'Dubai', 'Asia/Dubai'],
    ['abudhabi', '아부다비', 'Abu Dhabi', 'Asia/Dubai'],
    ['doha', '도하', 'Doha', 'Asia/Qatar'],
    ['riyadh', '리야드', 'Riyadh', 'Asia/Riyadh'],
    ['tehran', '테헤란', 'Tehran', 'Asia/Tehran'],
    ['telaviv', '텔아비브', 'Tel Aviv', 'Asia/Jerusalem'],
    ['istanbul', '이스탄불', 'Istanbul', 'Europe/Istanbul'],
    ['moscow', '모스크바', 'Moscow', 'Europe/Moscow'],
    ['kyiv', '키이우', 'Kyiv', 'Europe/Kyiv'],
    ['athens', '아테네', 'Athens', 'Europe/Athens'],
    ['rome', '로마', 'Rome', 'Europe/Rome'],
    ['milan', '밀라노', 'Milan', 'Europe/Rome'],
    ['paris', '파리', 'Paris', 'Europe/Paris'],
    ['berlin', '베를린', 'Berlin', 'Europe/Berlin'],
    ['munich', '뮌헨', 'Munich', 'Europe/Berlin'],
    ['madrid', '마드리드', 'Madrid', 'Europe/Madrid'],
    ['barcelona', '바르셀로나', 'Barcelona', 'Europe/Madrid'],
    ['amsterdam', '암스테르담', 'Amsterdam', 'Europe/Amsterdam'],
    ['brussels', '브뤼셀', 'Brussels', 'Europe/Brussels'],
    ['zurich', '취리히', 'Zurich', 'Europe/Zurich'],
    ['vienna', '빈', 'Vienna', 'Europe/Vienna'],
    ['prague', '프라하', 'Prague', 'Europe/Prague'],
    ['warsaw', '바르샤바', 'Warsaw', 'Europe/Warsaw'],
    ['stockholm', '스톡홀름', 'Stockholm', 'Europe/Stockholm'],
    ['oslo', '오슬로', 'Oslo', 'Europe/Oslo'],
    ['copenhagen', '코펜하겐', 'Copenhagen', 'Europe/Copenhagen'],
    ['helsinki', '헬싱키', 'Helsinki', 'Europe/Helsinki'],
    ['lisbon', '리스본', 'Lisbon', 'Europe/Lisbon'],
    ['london', '런던', 'London', 'Europe/London'],
    ['dublin', '더블린', 'Dublin', 'Europe/Dublin'],
    ['reykjavik', '레이캬비크', 'Reykjavik', 'Atlantic/Reykjavik'],
    ['cairo', '카이로', 'Cairo', 'Africa/Cairo'],
    ['johannesburg', '요하네스버그', 'Johannesburg', 'Africa/Johannesburg'],
    ['nairobi', '나이로비', 'Nairobi', 'Africa/Nairobi'],
    ['lagos', '라고스', 'Lagos', 'Africa/Lagos'],
    ['casablanca', '카사블랑카', 'Casablanca', 'Africa/Casablanca'],
    ['newyork', '뉴욕', 'New York', 'America/New_York'],
    ['washington', '워싱턴', 'Washington', 'America/New_York'],
    ['boston', '보스턴', 'Boston', 'America/New_York'],
    ['miami', '마이애미', 'Miami', 'America/New_York'],
    ['chicago', '시카고', 'Chicago', 'America/Chicago'],
    ['dallas', '댈러스', 'Dallas', 'America/Chicago'],
    ['denver', '덴버', 'Denver', 'America/Denver'],
    ['phoenix', '피닉스', 'Phoenix', 'America/Phoenix'],
    ['losangeles', '로스앤젤레스', 'Los Angeles', 'America/Los_Angeles'],
    ['sanfrancisco', '샌프란시스코', 'San Francisco', 'America/Los_Angeles'],
    ['seattle', '시애틀', 'Seattle', 'America/Los_Angeles'],
    ['vancouver', '밴쿠버', 'Vancouver', 'America/Vancouver'],
    ['toronto', '토론토', 'Toronto', 'America/Toronto'],
    ['mexicocity', '멕시코시티', 'Mexico City', 'America/Mexico_City'],
    ['honolulu', '호놀룰루', 'Honolulu', 'Pacific/Honolulu'],
    ['anchorage', '앵커리지', 'Anchorage', 'America/Anchorage'],
    ['saopaulo', '상파울루', 'Sao Paulo', 'America/Sao_Paulo'],
    ['riodejaneiro', '리우데자네이루', 'Rio de Janeiro', 'America/Sao_Paulo'],
    ['buenosaires', '부에노스아이레스', 'Buenos Aires', 'America/Argentina/Buenos_Aires'],
    ['santiago', '산티아고', 'Santiago', 'America/Santiago'],
    ['lima', '리마', 'Lima', 'America/Lima'],
    ['bogota', '보고타', 'Bogota', 'America/Bogota'],
    ['sydney', '시드니', 'Sydney', 'Australia/Sydney'],
    ['melbourne', '멜버른', 'Melbourne', 'Australia/Melbourne'],
    ['brisbane', '브리즈번', 'Brisbane', 'Australia/Brisbane'],
    ['perth', '퍼스', 'Perth', 'Australia/Perth'],
    ['auckland', '오클랜드', 'Auckland', 'Pacific/Auckland'],
    ['suva', '피지', 'Suva', 'Pacific/Fiji'],
    ['guam', '괌', 'Guam', 'Pacific/Guam'],
    ['saipan', '사이판', 'Saipan', 'Pacific/Saipan']
  ];
  const CITIES = CITY_SRC.map(c => ({ id: c[0], ko: c[1], en: c[2], tz: c[3] }));
  const CITY_BY_ID = {};
  CITIES.forEach(c => { CITY_BY_ID[c.id] = c; });

  /* ============================ 세계 시계 ============================ */
  let worldRows = {};
  let worldEditing = false;

  function renderWorld() {
    const list = $('#world-list');
    list.innerHTML = '';
    worldRows = {};
    state.cities.forEach(id => {
      const c = CITY_BY_ID[id];
      if (!c) return;
      const li = document.createElement('li');
      li.className = 'row city tap';
      li.dataset.city = id;
      li.setAttribute('data-testid', 'city-row');
      li.innerHTML =
        '<button class="minus" data-act="del" aria-label="' + c.ko + ' 삭제">−</button>' +
        '<div class="row-text"><div class="row-sub"></div><div class="row-title"></div></div>' +
        '<div class="city-time"></div>';
      li.querySelector('.row-title').textContent = c.ko;
      li.addEventListener('click', ev => {
        if (ev.target.closest('[data-act="del"]')) removeCity(id);
      });
      list.appendChild(li);
      worldRows[id] = {
        li: li,
        sub: li.querySelector('.row-sub'),
        time: li.querySelector('.city-time')
      };
    });
    $('#world-empty').hidden = state.cities.length > 0;
    updateWorld(new Date());
  }

  function updateWorld(now) {
    const local = cityParts(LOCAL_TZ, now);
    Object.keys(worldRows).forEach(id => {
      const c = CITY_BY_ID[id], r = worldRows[id];
      if (!c || !r) return;
      const p = cityParts(c.tz, now);
      const ap = p.h < 12 ? '오전' : '오후';
      const h12 = p.h % 12 === 0 ? 12 : p.h % 12;
      const hhmm = ap + h12 + ':' + pad2(p.m);
      if (r.time.dataset.v !== hhmm) {
        r.time.dataset.v = hhmm;
        r.time.innerHTML = '<span class="ampm">' + ap + '</span>' + h12 + ':' + pad2(p.m);
      }
      const meta = dayWord(p, local) + ', ' + offsetText(c.tz, now);
      if (r.sub.textContent !== meta) r.sub.textContent = meta;
      if (r.li.dataset.phase !== 'flat') r.li.dataset.phase = 'flat';
    });
  }

  function removeCity(id) {
    const row = worldRows[id];
    const finish = () => {
      state.cities = state.cities.filter(x => x !== id);
      save();
      renderWorld();
    };
    if (row) {
      row.li.classList.add('removing');
      setTimeout(finish, 220);
    } else finish();
  }

  function addCity(id) {
    if (state.cities.indexOf(id) >= 0) return;
    state.cities.push(id);
    save();
    renderWorld();
    const row = worldRows[id];
    if (row) row.li.classList.add('insert');
  }

  $('#world-edit').addEventListener('click', () => {
    worldEditing = !worldEditing;
    $('#scr-world').classList.toggle('editing', worldEditing);
    $('#world-edit').textContent = worldEditing ? '완료' : '편집';
  });
  $('#world-add').addEventListener('click', openCitySheet);

  function openCitySheet() {
    Sheet.open({
      title: '도시 선택',
      left: { label: '취소', onClick: () => Sheet.close() },
      build: function (body) {
        const bar = document.createElement('div');
        bar.className = 'searchbar';
        bar.innerHTML =
          '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.4"/>' +
          '<path d="M15.8 15.8 20 20"/></svg>' +
          '<input type="search" id="city-search" data-testid="city-search" placeholder="도시 검색" ' +
          'autocomplete="off" spellcheck="false" aria-label="도시 검색">';
        body.appendChild(bar);
        const list = document.createElement('div');
        list.className = 'list city-pick';
        list.setAttribute('data-testid', 'city-pick');
        body.appendChild(list);
        const input = bar.querySelector('input');

        function paint(q) {
          const query = (q || '').trim().toLowerCase();
          const now = new Date();
          list.innerHTML = '';
          const shown = CITIES.filter(c => {
            if (!query) return true;
            return c.ko.toLowerCase().indexOf(query) >= 0 || c.en.toLowerCase().indexOf(query) >= 0;
          });
          if (!shown.length) {
            list.innerHTML = '<div class="row"><span class="row-title" style="color:var(--text-3)">검색 결과 없음</span></div>';
            return;
          }
          shown.forEach(c => {
            const p = cityParts(c.tz, now);
            const added = state.cities.indexOf(c.id) >= 0;
            const row = document.createElement('div');
            row.className = 'row tap';
            row.dataset.city = c.id;
            row.innerHTML =
              '<div class="row-text"><div class="row-title"></div><div class="row-sub"></div></div>' +
              '<div class="row-value"><span class="pick-time">' + pad2(p.h) + ':' + pad2(p.m) + '</span>' +
              '<span class="check' + (added ? ' on' : '') + '"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></span></div>';
            row.querySelector('.row-title').textContent = c.ko;
            row.querySelector('.row-sub').textContent = c.en;
            row.addEventListener('click', () => {
              if (state.cities.indexOf(c.id) >= 0) {
                state.cities = state.cities.filter(x => x !== c.id);
                row.querySelector('.check').classList.remove('on');
              } else {
                addCity(c.id);
                row.querySelector('.check').classList.add('on');
              }
              save();
              renderWorld();
            });
            list.appendChild(row);
          });
        }
        paint('');
        input.addEventListener('input', () => paint(input.value));
        setTimeout(() => { try { input.focus({ preventScroll: true }); } catch (e) {} }, 260);
      }
    });
  }

  /* ============================ 시트 ============================ */
  const Sheet = (function () {
    const root = $('#sheet-root');
    let stack = [];
    let scrim = null;
    let closingTimer = null;

    function ensureScrim() {
      if (scrim) return scrim;
      scrim = document.createElement('div');
      scrim.className = 'scrim';
      scrim.addEventListener('click', close);
      root.appendChild(scrim);
      return scrim;
    }

    function make(o) {
      const el = document.createElement('div');
      el.className = 'sheet';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      if (o.title) el.setAttribute('aria-label', o.title);
      // 시트가 걷힐 때(닫기·뒤로 가기·딴 시트로 교체) 할 일 — 미리듣기 정지에 쓴다
      el.__onClose = typeof o.onClose === 'function' ? o.onClose : null;

      const grab = document.createElement('div');
      grab.className = 'sheet-grab';
      el.appendChild(grab);

      const head = document.createElement('div');
      head.className = 'sheet-head';
      const left = document.createElement('button');
      left.type = 'button';
      left.className = 'txt-btn cancel';
      const title = document.createElement('div');
      title.className = 'sheet-title';
      title.textContent = o.title || '';
      const right = document.createElement('button');
      right.type = 'button';
      right.className = 'txt-btn right';
      if (o.left) {
        left.textContent = o.left.label || '취소';
        left.addEventListener('click', () => (o.left.onClick ? o.left.onClick() : back()));
      } else {
        left.style.visibility = 'hidden';
      }
      if (o.right) {
        right.textContent = o.right.label || '완료';
        right.addEventListener('click', () => (o.right.onClick ? o.right.onClick() : back()));
      } else {
        right.style.visibility = 'hidden';
      }
      head.appendChild(left);
      head.appendChild(title);
      head.appendChild(right);
      el.appendChild(head);

      const body = document.createElement('div');
      body.className = 'sheet-body';
      el.appendChild(body);
      if (o.build) o.build(body, el);
      return el;
    }

    function frame(fn) { requestAnimationFrame(() => requestAnimationFrame(fn)); }

    function teardown(el) {
      if (!el) return;
      const fn = el.__onClose;
      el.__onClose = null;
      try { el.remove(); } catch (e) {}
      if (fn) { try { fn(); } catch (e) {} }
    }

    function open(o) {
      if (closingTimer) { clearTimeout(closingTimer); closingTimer = null; }
      stack.forEach(teardown);
      stack = [];
      ensureScrim();
      const el = make(o);
      root.appendChild(el);
      stack.push(el);
      void root.offsetHeight;
      frame(() => root.classList.add('on'));
      document.body.classList.add('sheet-open');
    }

    function push(o) {
      if (!stack.length) return open(o);
      const prev = stack[stack.length - 1];
      const el = make(o);
      el.classList.add('push');
      root.appendChild(el);
      stack.push(el);
      prev.classList.add('behind');
      document.body.classList.add('sheet-open');
    }

    function back() {
      if (stack.length <= 1) return close();
      const el = stack.pop();
      // 뒤로 갈 때는 오른쪽으로 미끄러져 나가고, 앞 시트는 제자리로 돌아온다
      el.classList.remove('push');
      el.style.transition = 'transform ' + '.28s cubic-bezier(.32,.72,0,1), opacity .22s ease';
      el.style.transform = 'translate(calc(-50% + 100%),0)';
      el.style.pointerEvents = 'none';
      setTimeout(() => teardown(el), 300);
      const prev = stack[stack.length - 1];
      if (prev) prev.classList.remove('behind');
    }

    function close() {
      if (!stack.length) return;
      try { Snd.stop(0.2); } catch (e) {}
      root.classList.remove('on');
      document.body.classList.remove('sheet-open');
      const els = stack.slice();
      stack = [];
      closingTimer = setTimeout(() => {
        els.forEach(teardown);
        closingTimer = null;
      }, 460);
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && stack.length) back();
    });

    return {
      open: open, push: push, back: back, close: close,
      show: function (o) { return stack.length ? push(o) : open(o); },
      get depth() { return stack.length; }
    };
  })();

  /* ============================ 사운드 시트 ============================ */
  function soundRowHtml(s, selected) {
    return '<div class="row tap sound-row' + (selected ? ' on' : '') + '" data-sound="' + s.id + '" role="button" tabindex="0">' +
      '<div class="row-text"><div class="row-title">' + s.name + '</div></div>' +
      '<span class="check"><svg viewBox="0 0 24 24"><use href="#i-check"/></svg></span>' +
      '<span class="preview-btn" role="button" tabindex="-1" aria-label="' + s.name + ' 미리 듣기">' +
      '<svg class="i" viewBox="0 0 24 24"><use href="#i-speaker"/></svg></span>' +
      '</div>';
  }

  // iOS 처럼 하위 목록을 가진 한 줄 — 누르면 펼쳐진다
  function soundGroupHtml(g, open) {
    return '<div class="row tap sound-row sound-group' + (open ? ' open' : '') + '" data-group="' + g.id + '" role="button" tabindex="0" aria-expanded="' + (open ? 'true' : 'false') + '">' +
      '<div class="row-text"><div class="row-title">' + g.name + '</div></div>' +
      '<span class="row-value"><svg class="chev gchev"><use href="#i-chevron"/></svg></span>' +
      '</div>';
  }

  function openSoundSheet(current, onPick, title) {
    let sel = current;
    Sheet.show({
      title: title || '사운드',
      left: { label: '취소', onClick: () => Sheet.back() },
      right: { label: '완료', onClick: () => Sheet.back() },
      // 이 시트가 걷히면 미리듣기를 멈춘다 — 알람 편집 시트 위에 겹쳐 열렸어도 확실하게
      onClose: function () { try { Snd.stop(0.2); } catch (e) {} },
      build: function (body) {
        const collapsed = {};
        let html = '';
        Snd.groups.forEach(function (g) {
          html += '<div class="section-title">' + g.title + '</div><div class="list sound-list">';
          g.items.forEach(function (it) {
            if (it.children) {
              const open = !collapsed[it.id];
              html += soundGroupHtml(it, open);
              html += '<div class="sound-children"' + (open ? '' : ' hidden') + ' data-group-children="' + it.id + '">' +
                it.children.map(function (c) { return soundRowHtml(c, c.id === sel); }).join('') + '</div>';
            } else {
              html += soundRowHtml(it, it.id === sel);
            }
          });
          html += '</div>';
        });
        const wrap = document.createElement('div');
        wrap.className = 'sound-wrap';
        wrap.setAttribute('data-testid', 'sound-list');
        wrap.innerHTML = html;
        body.appendChild(wrap);

        wrap.addEventListener('click', ev => {
          const grp = ev.target.closest('[data-group]');
          if (grp) {
            const id = grp.dataset.group;
            const box = wrap.querySelector('[data-group-children="' + id + '"]');
            const open = grp.classList.toggle('open');
            grp.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (box) box.hidden = !open;
            return;
          }
          const row = ev.target.closest('[data-sound]');
          if (!row) return;
          const id = row.dataset.sound;
          if (ev.target.closest('.preview-btn')) {
            Snd.preview(id);
            markPlaying(row);
            return;
          }
          sel = id;
          $$('.sound-row', wrap).forEach(r => r.classList.toggle('on', r.dataset.sound === id));
          onPick(id);
          Snd.preview(id);
          markPlaying(row);
        });
      }
    });
  }

  // 스피커 표시 — 실제로 울리는 동안만 오렌지로 남긴다(미리듣기는 계속 반복된다)
  let markTimer = null;
  function markPlaying(row) {
    clearInterval(markTimer);
    if (!row) return;
    const paint = function () {
      const id = Snd.playingId();
      $$('.preview-btn.playing').forEach(b => {
        const r = b.closest('[data-sound]');
        if (!id || !r || r.dataset.sound !== id) b.classList.remove('playing');
      });
      if (!id) { clearInterval(markTimer); markTimer = null; return; }
      const btn = row.querySelector('.preview-btn');
      if (btn) btn.classList.add('playing');
    };
    paint();
    markTimer = setInterval(paint, 400);
  }

  /* ============================ 알람 ============================ */
  function fmtAlarmTime(a) {
    const ap = a.h < 12 ? '오전' : '오후';
    const h12 = a.h % 12 === 0 ? 12 : a.h % 12;
    return ap + ' ' + h12 + ':' + pad2(a.m);
  }
  function alarmClock(a) {
    const h12 = a.h % 12 === 0 ? 12 : a.h % 12;
    return h12 + ':' + pad2(a.m);
  }
  function repeatText(days) {
    if (!days || !days.length) return '안 함';
    const set = days.slice().sort((a, b) => a - b);
    if (set.length === 7) return '매일';
    if (set.length === 5 && set.join(',') === '1,2,3,4,5') return '평일';
    if (set.length === 2 && set.join(',') === '0,6') return '주말';
    if (set.length === 1) return DAY_FULL[set[0]] + '마다';
    return DAY_ORDER.filter(d => set.indexOf(d) >= 0).map(d => DAY_FULL[d]).join(', ');
  }
  function alarmSort(a, b) { return (a.h * 60 + a.m) - (b.h * 60 + b.m); }

  function alarmRow(a) {
    const li = document.createElement('li');
    li.className = 'row alarm tap' + (a.on ? '' : ' off');
    li.dataset.id = a.id;
    li.setAttribute('data-testid', 'alarm-row');
    const label = a.label && a.label.trim() ? a.label : '알람';
    const sub = label + (a.days && a.days.length ? ', ' + repeatText(a.days) : '');
    const ap = a.h < 12 ? '오전' : '오후';
    const h12 = a.h % 12 === 0 ? 12 : a.h % 12;
    li.innerHTML =
      '<button class="minus" data-act="del" aria-label="알람 삭제">−</button>' +
      '<div class="row-text"><div class="alarm-time"><span class="ampm"></span><span class="hh"></span></div>' +
      '<div class="row-sub"></div></div>' +
      '<button class="switch" role="switch" data-act="toggle" aria-checked="' + (a.on ? 'true' : 'false') + '" ' +
      'aria-label="' + fmtAlarmTime(a) + ' 알람"></button>';
    const sw = li.querySelector('.switch');
    sw.innerHTML = '<span class="knob"></span>';
    li.querySelector('.ampm').textContent = ap;
    li.querySelector('.hh').textContent = h12 + ':' + pad2(a.m);
    li.querySelector('.row-sub').textContent = sub;
    li.querySelector('.switch').setAttribute('data-testid', 'alarm-toggle');

    li.addEventListener('click', ev => {
      if (ev.target.closest('[data-act="del"]')) {
        li.classList.add('removing');
        setTimeout(() => {
          state.alarms = state.alarms.filter(x => x.id !== a.id);
          save(); renderAlarms();
        }, 210);
        return;
      }
      if (ev.target.closest('[data-act="toggle"]')) {
        a.on = !a.on;
        li.classList.toggle('off', !a.on);
        ev.target.closest('.switch').setAttribute('aria-checked', a.on ? 'true' : 'false');
        save();
        return;
      }
      openAlarmSheet(a.id);
    });
    return li;
  }

  function renderAlarms() {
    const main = $('#alarm-list'), other = $('#alarm-other'), wake = $('#alarm-wake');
    main.innerHTML = '';
    other.innerHTML = '';
    wake.innerHTML = '';
    wake.appendChild(wakeRow());
    const repeating = state.alarms.filter(a => a.days && a.days.length).sort(alarmSort);
    const once = state.alarms.filter(a => !a.days || !a.days.length).sort(alarmSort);
    repeating.forEach(a => main.appendChild(alarmRow(a)));
    once.forEach(a => other.appendChild(alarmRow(a)));
    $('#alarm-repeat-title').hidden = repeating.length === 0;
    $('#alarm-other-title').hidden = once.length === 0;
    $('#alarm-empty').hidden = state.alarms.length > 0;
  }

  /* ---------------------------- 수면 | 기상 ---------------------------- */
  const WAKE_SOUNDS = ['early-riser', 'droplets'];

  function wakeRow() {
    const w = state.wake;
    const li = document.createElement('li');
    li.className = 'row wake tap';
    li.setAttribute('data-testid', 'wake-row');
    const ap = w.h < 12 ? '오전' : '오후';
    const h12 = w.h % 12 === 0 ? 12 : w.h % 12;
    const set = !!w.on;
    li.innerHTML =
      '<div class="wake-main">' +
        '<div class="wake-big' + (set ? '' : ' off') + '" data-testid="wake-time"></div>' +
        '<div class="wake-sub" data-testid="wake-sub">내일 아침</div>' +
      '</div>' +
      '<button class="wake-pill" type="button" data-act="change" data-testid="wake-change">변경</button>' +
      (set ? '<button class="switch" role="switch" data-act="toggle" aria-checked="true" ' +
        'aria-label="기상 알람" data-testid="wake-toggle"><span class="knob"></span></button>' : '');
    const big = li.querySelector('[data-testid="wake-time"]');
    if (set) big.innerHTML = '<span class="ampm">' + ap + '</span>' + h12 + ':' + pad2(w.m);
    else big.textContent = '알람 없음';

    li.addEventListener('click', ev => {
      if (ev.target.closest('[data-act="toggle"]')) {
        w.on = !w.on;
        save();
        renderAlarms();
        return;
      }
      openWakeSheet();
    });
    return li;
  }

  function openWakeSheet() {
    const w = state.wake;
    const draft = { h: w.h, m: w.m, sound: w.sound };
    let soundSpan = null;
    Sheet.open({
      title: '수면 | 기상',
      left: { label: '취소', onClick: () => Sheet.close() },
      right: {
        label: '저장',
        onClick: function () {
          state.wake = { on: true, h: draft.h, m: draft.m, sound: draft.sound };
          save();
          renderAlarms();
          Sheet.close();
          toast('기상 알람을 ' + (draft.h < 12 ? '오전 ' : '오후 ') +
            (draft.h % 12 === 0 ? 12 : draft.h % 12) + ':' + pad2(draft.m) + '에 맞췄습니다');
        }
      },
      onClose: function () { try { Snd.stop(0.2); } catch (e) {} },
      build: function (body) {
        const wrap = document.createElement('div');
        wrap.className = 'wheel';
        wrap.setAttribute('data-testid', 'wake-wheel');
        const band = document.createElement('div');
        band.className = 'wheel-band';
        wrap.appendChild(band);

        let ampm = draft.h < 12 ? 0 : 1;
        let h12 = draft.h % 12 === 0 ? 12 : draft.h % 12;
        const sync = () => { draft.h = (h12 % 12) + (ampm === 1 ? 12 : 0); };
        const apCol = makeColumn(['오전', '오후'], ampm, 'ampm', i => { ampm = i; sync(); });
        const hCol = makeColumn(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          h12 - 1, 'hour', i => { h12 = i + 1; sync(); });
        const mCol = makeColumn(Array.from({ length: 60 }, (_, i) => pad2(i)), draft.m, 'min',
          i => { draft.m = i; });
        wrap.appendChild(apCol); wrap.appendChild(hCol); wrap.appendChild(mCol);
        body.appendChild(wrap);

        const list = document.createElement('div');
        list.className = 'list';
        list.innerHTML =
          '<div class="row tap" data-k="sound" role="button" tabindex="0">' +
          '<span class="row-title">사운드</span><span class="row-value"><span data-v="sound"></span>' +
          '<svg class="chev" viewBox="0 0 24 24"><use href="#i-chevron"/></svg></span></div>' +
          '<div class="row"><span class="row-title">기상 알람</span>' +
          '<button class="switch" type="button" role="switch" data-k="on" aria-checked="true" ' +
          'aria-label="기상 알람"><span class="knob"></span></button></div>';
        body.appendChild(list);
        soundSpan = list.querySelector('[data-v="sound"]');
        soundSpan.textContent = Snd.nameOf(draft.sound);

        list.addEventListener('click', ev => {
          const row = ev.target.closest('[data-k]');
          if (!row) return;
          if (row.dataset.k === 'sound') {
            openSoundSheet(draft.sound, id => {
              draft.sound = id;
              soundSpan.textContent = Snd.nameOf(id);
            }, '기상 사운드');
          }
        });

        requestAnimationFrame(() => { apCol.init(); hCol.init(); mCol.init(); });
      }
    });
  }

  let alarmEditing = false;
  $('#alarm-edit').addEventListener('click', () => {
    alarmEditing = !alarmEditing;
    $('#scr-alarm').classList.toggle('editing', alarmEditing);
    $('#alarm-edit').textContent = alarmEditing ? '완료' : '편집';
  });
  $('#alarm-add').addEventListener('click', () => openAlarmSheet(null));

  /* ---------------------------- 휠 피커 ---------------------------- */
  const WHEEL_ITEM = 38;
  function makeColumn(items, idx, cls, onSel, itemH) {
    const IH = itemH || WHEEL_ITEM;
    const col = document.createElement('div');
    col.className = 'wheel-col ' + cls;
    const padTop = document.createElement('div');
    padTop.className = 'wheel-pad';
    col.appendChild(padTop);
    const btns = items.map((label, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wheel-item' + (i === idx ? ' sel' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        goTo(i);
      });
      col.appendChild(b);
      return b;
    });
    const padBot = document.createElement('div');
    padBot.className = 'wheel-pad';
    col.appendChild(padBot);

    let cur = idx, raf = 0;
    function sync() {
      const i = Math.max(0, Math.min(items.length - 1, Math.round(col.scrollTop / IH)));
      if (i === cur) return;
      cur = i;
      btns.forEach((b, k) => b.classList.toggle('sel', k === i));
      onSel(i);
    }
    function paintSel(i) {
      cur = i;
      btns.forEach((b, k) => b.classList.toggle('sel', k === i));
    }
    function nearest() {
      return Math.max(0, Math.min(items.length - 1, Math.round(col.scrollTop / IH)));
    }
    // 특정 칸으로 이동 — 바로 반영하고 부드럽게 스크롤한다(클릭·키보드 공용)
    function goTo(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      paintSel(i);
      onSel(i);
      animateTo(i * IH);
    }
    // 거리에 상관없이 270ms 동안 감속하며 이동(iOS 피커 같은 느낌)
    let animRAF = 0;
    function animateTo(target) {
      cancelAnimationFrame(animRAF);
      const from = col.scrollTop, delta = target - from, t0 = performance.now(), DUR = 270;
      if (Math.abs(delta) < 1) { col.scrollTop = target; settleAfter(); return; }
      const snap = getComputedStyle(col).scrollSnapType;
      col.style.scrollBehavior = 'auto';
      col.style.scrollSnapType = 'none';                 // 애니메이션 중 스냅이 끼어들지 않게
      (function step() {
        const k = Math.min(1, (performance.now() - t0) / DUR);
        const e = 1 - Math.pow(1 - k, 3);                 // ease-out: 빠르게 시작해 부드럽게 멈춤
        col.scrollTop = from + delta * e;
        if (k < 1) { animRAF = requestAnimationFrame(step); return; }
        col.scrollTop = target;
        col.style.scrollSnapType = snap;
        col.style.scrollBehavior = '';
        settleAfter();
      })();
    }
    // 스크롤이 멈춘 뒤 마지막 한 번 더 맞춘다(마지막 scroll 이벤트를 놓쳐 1칸 어긋나는 경우 방지)
    let settleRAF = 0;
    function settleAfter() {
      cancelAnimationFrame(settleRAF);
      let last = col.scrollTop, still = 0;
      (function step() {
        const now = col.scrollTop;
        if (Math.abs(now - last) < 0.5) still++; else still = 0;
        last = now;
        if (still >= 3) { sync(); return; }
        settleRAF = requestAnimationFrame(step);
      })();
    }
    col.addEventListener('scroll', () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { raf = 0; sync(); });
    }, { passive: true });
    col.init = () => { col.scrollTop = cur * IH; };
    // 지금 화면에 놓인(가운데 밴드에 걸린) 항목 번호 — 스크롤이 아직 안 맞았어도 사용자가 보는 값을 그대로 읽는다
    col.value = () => Math.max(0, Math.min(items.length - 1, Math.round(col.scrollTop / IH)));
    // 밖에서 값을 옮길 때(최근 항목·타이머 초기화) — 스크롤을 옮기고 선택 표시도 맞춘다
    col.jump = function (i) {
      cur = i;
      btns.forEach((b, k) => b.classList.toggle('sel', k === i));
      col.scrollTop = i * IH;
    };

    /* ------- 마우스 드래그 · 키보드 — 데스크톱에서도 휠처럼 돌린다 ------- */
    let drag = null, draggedAt = 0;
    function onPointerMove(ev) {
      if (!drag) return;
      const dy = ev.clientY - drag.y;
      if (!drag.moved && Math.abs(dy) < 5) return;
      drag.moved = true;
      col.classList.add('dragging');
      col.scrollTop = drag.top - dy;
      ev.preventDefault();
    }
    function endDrag() {
      document.removeEventListener('pointermove', onPointerMove, true);
      document.removeEventListener('pointerup', endDrag, true);
      document.removeEventListener('pointercancel', endDrag, true);
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      col.classList.remove('dragging');
      col.style.scrollBehavior = '';
      if (!moved) return;                                  // 움직임이 없으면 항목 클릭으로 둔다
      draggedAt = performance.now();
      const i = nearest();
      paintSel(i);
      onSel(i);
      animateTo(i * IH);                                  // 가까운 눈금에 스냅
    }
    col.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'touch') return;              // 터치는 브라우저 기본 스크롤에 맡긴다
      if (ev.pointerType === 'mouse' && ev.button !== 0) return;
      drag = { y: ev.clientY, top: col.scrollTop, moved: false };
      col.style.scrollBehavior = 'auto';
      document.addEventListener('pointermove', onPointerMove, true);
      document.addEventListener('pointerup', endDrag, true);
      document.addEventListener('pointercancel', endDrag, true);
    });
    // 드래그 끝에 따라오는 클릭은 무시(드래그와 클릭을 5px로 구분)
    col.addEventListener('click', ev => {
      if (performance.now() - draggedAt < 320) { ev.preventDefault(); ev.stopImmediatePropagation(); }
    }, true);

    col.tabIndex = 0;
    col.setAttribute('aria-label', cls === 'hour' ? '시간' : cls === 'min' ? '분' : cls === 'sec' ? '초' : (cls === 'ampm' ? '오전 오후' : '값'));
    col.addEventListener('keydown', ev => {
      const k = ev.key;
      if (k !== 'ArrowUp' && k !== 'ArrowDown' && k !== 'PageUp' && k !== 'PageDown' && k !== 'Home' && k !== 'End') return;
      ev.preventDefault();
      const step = (k === 'PageUp' || k === 'PageDown') ? 5 : 1;
      let i = nearest();
      if (k === 'ArrowUp') i -= step;
      else if (k === 'ArrowDown') i += step;
      else if (k === 'PageUp') i -= step;
      else if (k === 'PageDown') i += step;
      else if (k === 'Home') i = 0;
      else i = items.length - 1;
      goTo(i);
    });
    col.goTo = goTo;
    return col;
  }

  function openAlarmSheet(id) {
    const isNew = !id;
    const found = isNew ? null : state.alarms.find(a => a.id === id);
    if (!isNew && !found) return;
    const draft = isNew
      ? { h: 7, m: 30, label: '알람', days: [], sound: state.alarmSound, snooze: true, on: true }
      : JSON.parse(JSON.stringify(found));

    const bodyRefs = {};

    function updateSpans() {
      if (!bodyRefs.repeat) return;
      bodyRefs.repeat.textContent = repeatText(draft.days);
      bodyRefs.label.textContent = draft.label && draft.label.trim() ? draft.label : '알람';
      bodyRefs.sound.textContent = Snd.nameOf(draft.sound);
    }

    Sheet.open({
      title: isNew ? '알람 추가' : '알람 편집',
      left: { label: '취소', onClick: () => Sheet.close() },
      right: {
        label: '저장',
        onClick: function () {
          draft.on = true;
          if (isNew) {
            draft.id = 'a' + Date.now().toString(36);
            state.alarms.push(draft);
          } else {
            const i = state.alarms.findIndex(a => a.id === id);
            if (i >= 0) state.alarms[i] = draft;
          }
          state.alarmSound = draft.sound;
          save();
          renderAlarms();
          toast(isNew ? '알람을 추가했습니다' : '알람을 저장했습니다');
          Sheet.close();
        }
      },
      build: function (body) {
        const wrap = document.createElement('div');
        wrap.className = 'wheel';
        wrap.setAttribute('data-testid', 'time-wheel');
        const band = document.createElement('div');
        band.className = 'wheel-band';
        wrap.appendChild(band);

        let ampm = draft.h < 12 ? 0 : 1;
        let h12 = draft.h % 12 === 0 ? 12 : draft.h % 12;
        let minuteIdx = draft.m;
        const sync = () => {
          draft.h = (h12 % 12) + (ampm === 1 ? 12 : 0);
          draft.m = minuteIdx;
        };
        const apCol = makeColumn(['오전', '오후'], ampm, 'ampm', i => { ampm = i; sync(); });
        const hCol = makeColumn(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
          h12 - 1, 'hour', i => { h12 = i + 1; sync(); });
        const mCol = makeColumn(Array.from({ length: 60 }, (_, i) => pad2(i)), draft.m, 'min',
          i => { minuteIdx = i; sync(); });
        wrap.appendChild(apCol);
        wrap.appendChild(hCol);
        wrap.appendChild(mCol);
        body.appendChild(wrap);

        const list = document.createElement('div');
        list.className = 'list';
        list.innerHTML =
          '<div class="row tap" data-k="repeat" role="button" tabindex="0">' +
          '<span class="row-title">반복</span><span class="row-value"><span data-v="repeat"></span>' +
          '<svg class="chev" viewBox="0 0 24 24"><use href="#i-chevron"/></svg></span></div>' +
          '<div class="row tap" data-k="label" role="button" tabindex="0">' +
          '<span class="row-title">레이블</span><span class="row-value"><span data-v="label"></span>' +
          '<svg class="chev" viewBox="0 0 24 24"><use href="#i-chevron"/></svg></span></div>' +
          '<div class="row tap" data-k="sound" role="button" tabindex="0">' +
          '<span class="row-title">사운드</span><span class="row-value"><span data-v="sound"></span>' +
          '<svg class="chev" viewBox="0 0 24 24"><use href="#i-chevron"/></svg></span></div>' +
          '<div class="row"><span class="row-title">다시 알림</span>' +
          '<button class="switch" type="button" role="switch" data-k="snooze" aria-checked="' +
          (draft.snooze ? 'true' : 'false') + '" aria-label="다시 알림"><span class="knob"></span></button></div>';
        body.appendChild(list);

        if (!isNew) {
          const del = document.createElement('div');
          del.className = 'list danger-list';
          del.innerHTML = '<div class="row tap center danger" data-k="delete" role="button" tabindex="0"><span class="row-title">알람 삭제</span></div>';
          body.appendChild(del);
        }

        bodyRefs.repeat = list.querySelector('[data-v="repeat"]');
        bodyRefs.label = list.querySelector('[data-v="label"]');
        bodyRefs.sound = list.querySelector('[data-v="sound"]');
        updateSpans();

        list.addEventListener('click', ev => {
          const row = ev.target.closest('[data-k]');
          if (!row) return;
          const k = row.dataset.k;
          if (k === 'snooze') {
            draft.snooze = !draft.snooze;
            row.setAttribute('aria-checked', draft.snooze ? 'true' : 'false');
          } else if (k === 'repeat') {
            openRepeatSheet(draft, updateSpans);
          } else if (k === 'label') {
            openLabelSheet(draft, updateSpans);
          } else if (k === 'sound') {
            openSoundSheet(draft.sound, id2 => { draft.sound = id2; updateSpans(); }, '사운드');
          } else if (k === 'delete') {
            state.alarms = state.alarms.filter(x => x.id !== id);
            save(); renderAlarms(); Sheet.close();
            toast('알람을 삭제했습니다');
          }
        });

        requestAnimationFrame(() => {
          apCol.init(); hCol.init(); mCol.init();
        });
      }
    });
  }

  function openRepeatSheet(draft, onChange) {
    const days = draft.days.slice();
    Sheet.push({
      title: '반복',
      left: { label: '취소', onClick: () => Sheet.back() },
      right: { label: '완료', onClick: () => Sheet.back() },
      build: function (body) {
        const list = document.createElement('div');
        list.className = 'list';
        list.setAttribute('data-testid', 'repeat-list');
        DAY_ORDER.forEach(d => {
          const row = document.createElement('div');
          row.className = 'row tap';
          row.dataset.day = String(d);
          row.innerHTML = '<span class="row-title">' + DAY_FULL[d] + '마다</span>' +
            '<span class="check' + (days.indexOf(d) >= 0 ? ' on' : '') + '">' +
            '<svg viewBox="0 0 24 24"><use href="#i-check"/></svg></span>';
          row.addEventListener('click', () => {
            const i = days.indexOf(d);
            if (i >= 0) days.splice(i, 1); else days.push(d);
            row.querySelector('.check').classList.toggle('on', days.indexOf(d) >= 0);
            draft.days = days.slice();
            onChange();
          });
          list.appendChild(row);
        });
        body.appendChild(list);
      }
    });
  }

  function openLabelSheet(draft, onChange) {
    let input;
    Sheet.push({
      title: '레이블',
      left: { label: '취소', onClick: () => Sheet.back() },
      right: {
        label: '완료',
        onClick: function () {
          draft.label = (input.value || '').trim() || '알람';
          onChange();
          Sheet.back();
        }
      },
      build: function (body) {
        const box = document.createElement('div');
        box.className = 'list';
        box.innerHTML = '<div class="row"><input class="text-field" type="text" maxlength="24" ' +
          'data-testid="label-input" placeholder="알람" aria-label="레이블"></div>';
        body.appendChild(box);
        input = box.querySelector('input');
        input.value = draft.label === '알람' ? '' : draft.label;
        setTimeout(() => { try { input.focus({ preventScroll: true }); } catch (e) {} }, 280);
        input.addEventListener('keydown', e => {
          if (e.key === 'Enter') {
            draft.label = (input.value || '').trim() || '알람';
            onChange();
            Sheet.back();
          }
        });
      }
    });
  }

  /* ============================ 스톱워치 ============================ */
  const sw = {
    running: false,
    elapsed: 0,
    startedAt: 0,
    laps: [],
    lastLap: 0,
    mode: state.swMode === 'analog' ? 'analog' : 'digital',
    domMode: null,
    refs: {}
  };

  function swParts(ms) {
    const total = Math.max(0, ms);
    return {
      cs: Math.floor(total / 10) % 100,
      s: Math.floor(total / 1000) % 60,
      m: Math.floor(total / 60000) % 60,
      h: Math.floor(total / 3600000)
    };
  }
  function fmtSpan(ms) {
    const p = swParts(ms);
    return (p.h ? p.h + ':' : '') + pad2(p.m) + ':' + pad2(p.s) + '.' + pad2(p.cs);
  }

  function paintStopwatch() {
    if (sw.running) sw.elapsed = performance.now() - sw.startedAt;
    const p = swParts(sw.elapsed);
    const timeEl = $('#sw-time');
    const needH = p.h > 0;
    const mode = needH ? 'h' : 'm';
    if (sw.domMode !== mode) {
      sw.domMode = mode;
      timeEl.innerHTML = needH
        ? '<span class="seg-h">0</span>:<span class="seg-m">00</span>:<span class="seg-s">00</span><span class="seg-frac">.00</span>'
        : '<span class="seg-m">00</span>:<span class="seg-s">00</span><span class="seg-frac">.00</span>';
      sw.refs = {
        h: timeEl.querySelector('.seg-h'),
        m: timeEl.querySelector('.seg-m'),
        s: timeEl.querySelector('.seg-s'),
        f: timeEl.querySelector('.seg-frac')
      };
    }
    if (sw.refs.h) sw.refs.h.textContent = String(p.h);
    if (sw.refs.m) {
      sw.refs.m.textContent = pad2(p.m);
      sw.refs.s.textContent = pad2(p.s);
      sw.refs.f.textContent = '.' + pad2(p.cs);
    }
    if (sw.mode === 'analog') paintHands();
  }

  function paintHands() {
    const ms = sw.elapsed;
    const secAng = (ms % 60000) / 60000 * 360;
    const subAng = (ms % 1800000) / 1800000 * 360;      // 위쪽 30분 서브다이얼
    const lapAng = (sw.lastLap % 60000) / 60000 * 360;
    const hs = $('#sw-hand-sec'), hsub = $('#sw-hand-sub'), hl = $('#sw-hand-lap');
    if (hs) hs.setAttribute('transform', 'rotate(' + secAng.toFixed(2) + ' 160 160)');
    if (hsub) hsub.setAttribute('transform', 'rotate(' + subAng.toFixed(2) + ' 160 109)');
    const txt = $('#sw-dial-digital');
    if (txt) {
      const str = fmtSpan(ms);
      if (txt.textContent !== str) txt.textContent = str;
    }
    if (hl) {
      if (sw.laps.length) {
        hl.hidden = false;
        hl.setAttribute('transform', 'rotate(' + lapAng.toFixed(2) + ' 160 160)');
      } else {
        hl.hidden = true;
      }
    }
  }

  function swButtons() {
    const left = $('#sw-left'), right = $('#sw-right');
    if (sw.running) {
      left.textContent = '랩';
      left.disabled = false;
      left.className = 'round gray';
      right.textContent = '중단';
      right.className = 'round red';
    } else if (sw.elapsed > 0) {
      left.textContent = '재설정';
      left.disabled = false;
      left.className = 'round gray';
      right.textContent = '시작';
      right.className = 'round green';
    } else {
      left.textContent = '랩';
      left.disabled = true;
      left.className = 'round gray';
      right.textContent = '시작';
      right.className = 'round green';
    }
    right.setAttribute('data-state', sw.running ? 'running' : 'idle');
  }

  function paintLaps() {
    const list = $('#sw-laps');
    list.innerHTML = '';
    const laps = sw.laps;
    let best = -1, worst = -1;
    if (laps.length >= 2) {
      let min = Infinity, max = -Infinity;
      laps.forEach((l, i) => {
        if (l.lap < min) { min = l.lap; best = i; }
        if (l.lap > max) { max = l.lap; worst = i; }
      });
    }
    laps.slice().reverse().forEach((l, ri) => {
      const i = laps.length - 1 - ri;
      const li = document.createElement('li');
      li.setAttribute('data-testid', 'lap-row');
      if (i === best) li.className = 'best';
      if (i === worst) li.className = 'worst';
      li.innerHTML = '<span class="lap-no">랩 ' + (i + 1) + '</span><span class="lap-time">' + fmtSpan(l.lap) + '</span>';
      list.appendChild(li);
    });
  }

  $('#sw-right').addEventListener('click', () => {
    if (sw.running) {
      sw.elapsed = performance.now() - sw.startedAt;
      sw.running = false;
    } else {
      sw.startedAt = performance.now() - sw.elapsed;
      sw.running = true;
    }
    swButtons();
    paintStopwatch();
  });

  $('#sw-left').addEventListener('click', () => {
    if (sw.running) {
      const now = performance.now() - sw.startedAt;
      sw.elapsed = now;
      sw.laps.push({ total: now, lap: now - sw.lastLap });
      sw.lastLap = now;
      paintLaps();
      paintHands();
    } else if (sw.elapsed > 0) {
      sw.elapsed = 0;
      sw.laps = [];
      sw.lastLap = 0;
      sw.domMode = null;
      paintLaps();
      paintStopwatch();
      paintHands();
    }
    swButtons();
  });

  $('#sw-mode').addEventListener('click', ev => {
    const b = ev.target.closest('.sw-dot');
    if (b) setSwMode(b.dataset.mode);
  });

  function setSwMode(mode, persist) {
    sw.mode = mode === 'analog' ? 'analog' : 'digital';
    if (persist !== false) { state.swMode = sw.mode; save(); }
    applySwMode();
  }

  // 좌우로 밀어서 디지털 ↔ 아날로그
  (function swSwipe() {
    const stage = $('#sw-stage');
    if (!stage) return;
    let x0 = null, y0 = 0, t0 = 0;
    stage.addEventListener('pointerdown', ev => {
      if (ev.pointerType === 'mouse' && ev.buttons !== 1) return;
      x0 = ev.clientX; y0 = ev.clientY; t0 = Date.now();
    });
    stage.addEventListener('pointerup', ev => {
      if (x0 === null) return;
      const dx = ev.clientX - x0, dy = ev.clientY - y0;
      x0 = null;
      if (Date.now() - t0 > 800) return;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      setSwMode(dx < 0 ? 'analog' : 'digital');
    });
    stage.addEventListener('pointercancel', () => { x0 = null; });
  })();

  function applySwMode() {
    const digital = $('#sw-digital'), analog = $('#sw-analog');
    const isAnalog = sw.mode === 'analog';
    if (digital) digital.hidden = isAnalog;
    if (analog) analog.hidden = !isAnalog;
    $$('#sw-mode .sw-dot').forEach(b => {
      const on = b.dataset.mode === sw.mode;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    if (isAnalog) paintHands();
  }

  function buildSwDial() {
    const ticks = $('#sw-dial-ticks');
    const nums = $('#sw-dial-nums');
    const subTicks = $('#sw-sub-ticks');
    const subNums = $('#sw-sub-nums');
    if (!ticks || ticks.childNodes.length) return;
    const NS = 'http://www.w3.org/2000/svg';

    // 0.2초 눈금 300개 — 5초마타 긴 눈금
    for (let i = 0; i < 300; i++) {
      const deg = i * 1.2;
      const major = i % 25 === 0;
      const r1 = major ? 133 : 138, r2 = 152;
      const a = deg * Math.PI / 180;
      const ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', (160 + Math.sin(a) * r1).toFixed(2));
      ln.setAttribute('y1', (160 - Math.cos(a) * r1).toFixed(2));
      ln.setAttribute('x2', (160 + Math.sin(a) * r2).toFixed(2));
      ln.setAttribute('y2', (160 - Math.cos(a) * r2).toFixed(2));
      ln.setAttribute('class', 'tick' + (major ? ' major' : ''));
      ticks.appendChild(ln);
    }

    // 숫자 — 60, 5, 10, …, 55
    [60, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55].forEach(s => {
      const a = (s % 60) * 6 * Math.PI / 180;
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', (160 + Math.sin(a) * 118).toFixed(1));
      t.setAttribute('y', (160 - Math.cos(a) * 118).toFixed(1));
      t.setAttribute('class', 'dial-num');
      t.textContent = String(s);
      nums.appendChild(t);
    });

    // 위쪽 30분 서브다이얼 — 30 이 12시 자리
    const SCX = 160, SCY = 109;
    for (let i = 0; i < 120; i++) {
      const deg = i * 3;
      const major = i % 5 === 0;
      const r1 = major ? 33 : 36, r2 = 40;
      const a = deg * Math.PI / 180;
      const ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', (SCX + Math.sin(a) * r1).toFixed(2));
      ln.setAttribute('y1', (SCY - Math.cos(a) * r1).toFixed(2));
      ln.setAttribute('x2', (SCX + Math.sin(a) * r2).toFixed(2));
      ln.setAttribute('y2', (SCY - Math.cos(a) * r2).toFixed(2));
      ln.setAttribute('class', 'sub-tick' + (major ? ' major' : ''));
      subTicks.appendChild(ln);
    }
    [30, 5, 10, 15, 20, 25].forEach(v => {
      const a = (v % 30) * 12 * Math.PI / 180;
      const t = document.createElementNS(NS, 'text');
      t.setAttribute('x', (SCX + Math.sin(a) * 21).toFixed(1));
      t.setAttribute('y', (SCY - Math.cos(a) * 21).toFixed(1));
      t.setAttribute('class', 'sub-num');
      t.textContent = String(v);
      subNums.appendChild(t);
    });
  }

  /* ============================ 타이머 ============================ */
  const timer = {
    duration: state.timerDuration || 300000,
    remaining: state.timerDuration || 300000,
    running: false,
    endsAt: 0,
    wheel: null,
    uiKey: ''
  };
  const CIRC = 2 * Math.PI * 140;
  const clamp01 = v => Math.max(0, Math.min(1, v));

  function fmtTimer(ms) {
    const total = Math.max(0, Math.round(ms / 1000));
    const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
    return h ? h + ':' + pad2(m) + ':' + pad2(s) : m + ':' + pad2(s);
  }
  function clockHHMM(t) {
    const d = new Date(t);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function timerPaused() {
    return !timer.running && timer.remaining > 0 && timer.remaining < timer.duration;
  }

  function paintTimer() {
    const running = timer.running;
    const paused = timerPaused();
    const active = running || paused;            // 오렌지 링을 보여 주는 상태

    $('#dial-wrap').hidden = !active;
    $('#timer-wheel').hidden = active;
    $('#timer-rest').hidden = active;

    const body = $('#timer-body');
    body.classList.toggle('running', running);
    body.classList.toggle('paused', paused);

    const key = active ? (running ? 'run' : 'pause') : 'idle';
    const prevKey = timer.uiKey;
    const switched = prevKey !== key;
    if (switched) {
      timer.uiKey = key;
      const left = $('#timer-cancel'), right = $('#timer-primary');
      if (active) {
        left.className = 'ring-btn gray';
        left.textContent = '취소';
        left.setAttribute('aria-label', '취소');
        right.className = 'ring-btn orange';
        right.innerHTML = '<svg class="i fill"><use href="#i-' + (running ? 'pause' : 'play') + '"/></svg>';
        right.setAttribute('aria-label', running ? '일시 정지' : '재개');
      } else {
        left.className = 'ring-btn gray';
        left.innerHTML = '<svg class="i"><use href="#i-x"/></svg>';
        left.setAttribute('aria-label', '취소');
        right.className = 'ring-btn green';
        right.innerHTML = '<svg class="i fill"><use href="#i-play"/></svg>';
        right.setAttribute('aria-label', '시작');
      }
    }

    // 휠로 돌아왔을 때(취소·초기화·종료)만 화면에 놓인 값을 실제 남은 시간에 맞춘다
    if (!active) {
      if (switched && (prevKey === 'run' || prevKey === 'pause')) { wheelSet(timer.duration); ensureWheelScroll(); }
      return;
    }

    const tEl = $('#timer-time');
    const tTxt = fmtTimer(Math.max(0, timer.remaining));
    if (tEl.textContent !== tTxt) tEl.textContent = tTxt;

    const total = Math.max(timer.duration, 1);
    const frac = clamp01(timer.remaining / total);
    const ring = $('#timer-progress');
    const dash = CIRC.toFixed(1);
    if (ring.style.strokeDasharray !== dash) ring.style.strokeDasharray = dash;
    ring.style.strokeDashoffset = (CIRC * (1 - frac)).toFixed(2);

    // 링만으로 남은 시간·끝나는 시각을 보여 준다(다이얼 손잡이는 설정용이라 숨긴다)
    const knob = $('#timer-knob');
    knob.style.opacity = '0';

    const endsAt = running ? timer.endsAt : Date.now() + timer.remaining;
    const endTxt = '🔔 ' + clockHHMM(endsAt);
    const endEl = $('#timer-end');
    if (endEl.textContent !== endTxt) endEl.textContent = endTxt;
  }

  function wheelSet(ms) {
    const w = timer.wheel;
    if (!w) return;
    const total = Math.max(0, Math.round(ms / 1000));
    w.hCol.jump(Math.min(23, Math.floor(total / 3600)));
    w.mCol.jump(Math.floor((total % 3600) / 60));
    w.sCol.jump(total % 60);
  }

  // 타이머 화면이 실제로 보일 때만 스크롤 위치를 잡는다(숨은 동안 scrollTop 은 무시된다)
  function wheelVisible() {
    const wrap = $('#timer-wheel');
    return !!(wrap && !wrap.hidden && wrap.offsetHeight > 0);
  }
  function ensureWheelScroll() {
    const w = timer.wheel;
    if (!w || !wheelVisible()) return;
    w.hCol.init(); w.mCol.init(); w.sCol.init();
  }
  // 시작 버튼은 '화면에 보이는' 휠 값을 그대로 쓴다(스크롤 이벤트를 놓쳤어도 어긋나지 않게)
  function commitTimerWheel() {
    const w = timer.wheel;
    if (!w || !wheelVisible()) return;
    const ms = (Math.min(23, w.hCol.value()) * 3600 + w.mCol.value() * 60 + w.sCol.value()) * 1000;
    if (ms !== timer.duration || timer.remaining !== ms) setTimerDuration(ms, { keepWheel: true });
  }

  let timerSaveTimer = null;
  function saveTimerSoon() {
    clearTimeout(timerSaveTimer);
    timerSaveTimer = setTimeout(save, 250);
  }

  function setTimerDuration(ms, opts) {
    if (timer.running) return;
    timer.duration = Math.max(0, ms);
    timer.remaining = timer.duration;
    state.timerDuration = timer.duration;
    saveTimerSoon();
    if (!(opts && opts.keepWheel)) wheelSet(timer.duration);
    paintTimer();
  }

  // 테이머 화면의 3열 휠 피커 — 시간 · 분 · 초
  function buildTimerWheel() {
    const wrap = $('#timer-wheel');
    if (!wrap || timer.wheel) return;
    const ITEM = 46;
    const total = Math.max(0, Math.round(timer.duration / 1000));
    let h = Math.min(23, Math.floor(total / 3600));
    let m = Math.floor((total % 3600) / 60);
    let s = total % 60;
    const sync = () => setTimerDuration((h * 3600 + m * 60 + s) * 1000, { keepWheel: true });
    const hCol = makeColumn(Array.from({ length: 24 }, (_, i) => i + ' 시간'), h, 'hour', i => { h = i; sync(); }, ITEM);
    const mCol = makeColumn(Array.from({ length: 60 }, (_, i) => i + ' 분'), m, 'min', i => { m = i; sync(); }, ITEM);
    const sCol = makeColumn(Array.from({ length: 60 }, (_, i) => i + ' 초'), s, 'sec', i => { s = i; sync(); }, ITEM);
    hCol.setAttribute('data-testid', 'wheel-hours');
    mCol.setAttribute('data-testid', 'wheel-minutes');
    sCol.setAttribute('data-testid', 'wheel-seconds');
    wrap.appendChild(hCol);
    wrap.appendChild(mCol);
    wrap.appendChild(sCol);
    timer.wheel = { hCol: hCol, mCol: mCol, sCol: sCol };
    requestAnimationFrame(() => { hCol.init(); mCol.init(); sCol.init(); ensureWheelScroll(); });
  }

  function timerStart() {
    commitTimerWheel();
    if (timer.duration <= 0) { toast('시간을 먼저 정해 주세요'); return; }
    if (timer.remaining <= 0) timer.remaining = timer.duration;
    timer.endsAt = Date.now() + timer.remaining;
    timer.running = true;
    pushRecent(timer.duration);
    paintTimer();
  }
  function timerPause() {
    timer.remaining = Math.max(0, timer.endsAt - Date.now());
    if (timer.remaining <= 0) { timer.running = true; timerComplete(); return; }
    timer.running = false;
    paintTimer();
  }
  function timerReset() {
    timer.running = false;
    timer.remaining = timer.duration;
    paintTimer();
  }

  function timerComplete() {
    if (!timer.running) return;
    timer.running = false;
    timer.remaining = 0;
    paintTimer();
    const dur = timer.duration;
    showRing('타이머', fmtTimer(dur), state.timerLabel || '타이머', state.timerSound,
      { snooze: true, kind: 'timer', duration: dur });
  }

  $('#timer-primary').addEventListener('click', () => {
    if (timer.running) timerPause();
    else timerStart();
  });
  $('#timer-cancel').addEventListener('click', () => {
    if (timer.running || timerPaused()) timerReset();
  });

  function pushRecent(ms) {
    const list = state.recent.filter(x => x !== ms);
    list.unshift(ms);
    state.recent = list.slice(0, 6);
    save();
    paintRecent();
  }
  function durLabel(ms) {
    const min = Math.round(ms / 60000);
    if (min >= 60 && min % 60 === 0) return (min / 60) + '시간';
    if (min >= 60) return (Math.floor(min / 60)) + '시간 ' + (min % 60) + '분';
    return min + '분';
  }
  function paintRecent() {
    const box = $('#timer-recent');
    if (!box) return;
    box.innerHTML = '';
    state.recent.forEach(ms => {
      const li = document.createElement('li');
      li.className = 'recent';
      li.setAttribute('data-testid', 'recent-chip');
      li.dataset.ms = String(ms);
      li.innerHTML =
        '<button class="minus" data-act="del" aria-label="최근 항목 삭제">−</button>' +
        '<span class="recent-text"><span class="recent-big"></span><span class="recent-sub"></span></span>' +
        '<button class="play-btn" type="button" data-act="start" aria-label="' + durLabel(ms) + ' 타이머 시작">' +
        '<svg class="i"><use href="#i-play"/></svg></button>';
      li.querySelector('.recent-big').textContent = fmtTimer(ms);
      li.querySelector('.recent-sub').textContent = durLabel(ms);
      li.addEventListener('click', ev => {
        if (ev.target.closest('[data-act="del"]')) {
          state.recent = state.recent.filter(x => x !== ms);
          save();
          paintRecent();
          return;
        }
        if (timer.running) return;
        if (!ev.target.closest('[data-act="start"]') && $('#scr-timer').classList.contains('editing')) return;
        startTimerWith(ms);
      });
      box.appendChild(li);
    });
  }

  function startTimerWith(ms) {
    if (timer.running) timerReset();
    timer.duration = ms;
    timer.remaining = ms;
    state.timerDuration = ms;
    save();
    wheelSet(ms);
    timerStart();
  }

  function paintTimerLabel() {
    const el = $('#timer-label-name');
    if (el) el.textContent = state.timerLabel || '타이머';
  }

  $('#timer-label').addEventListener('click', () => {
    let input;
    const commit = function () {
      state.timerLabel = (input.value || '').trim() || '타이머';
      save();
      paintTimerLabel();
      Sheet.back();
    };
    Sheet.push({
      title: '레이블',
      left: { label: '취소', onClick: () => Sheet.back() },
      right: { label: '완료', onClick: commit },
      build: function (body) {
        const box = document.createElement('div');
        box.className = 'list';
        box.innerHTML = '<div class="row"><input class="text-field" type="text" maxlength="24" ' +
          'data-testid="timer-label-input" placeholder="타이머" aria-label="레이블"></div>';
        body.appendChild(box);
        input = box.querySelector('input');
        input.value = state.timerLabel === '타이머' ? '' : state.timerLabel;
        setTimeout(() => { try { input.focus({ preventScroll: true }); } catch (e) {} }, 280);
        input.addEventListener('keydown', e => { if (e.key === 'Enter') commit(); });
      }
    });
  });

  $('#timer-edit').addEventListener('click', () => {
    const on = !$('#scr-timer').classList.contains('editing');
    $('#scr-timer').classList.toggle('editing', on);
    $('#timer-edit').textContent = on ? '완료' : '편집';
  });

  $('#timer-sound').addEventListener('click', () => {
    openSoundSheet(state.timerSound, id => {
      state.timerSound = id;
      save();
      $('#timer-sound-name').textContent = Snd.nameOf(id);
    }, '타이머 종료 시');
  });

  function buildTimerDial() {
    const g = $('#timer-ticks');
    if (!g || g.childNodes.length) return;
    const NS = 'http://www.w3.org/2000/svg';
    for (let i = 0; i < 60; i++) {
      const ang = i * 6 * Math.PI / 180;
      const major = i % 5 === 0;
      const r1 = major ? 118 : 124;
      const r2 = 130;
      const ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', (160 + Math.sin(ang) * r1).toFixed(1));
      ln.setAttribute('y1', (160 - Math.cos(ang) * r1).toFixed(1));
      ln.setAttribute('x2', (160 + Math.sin(ang) * r2).toFixed(1));
      ln.setAttribute('y2', (160 - Math.cos(ang) * r2).toFixed(1));
      ln.setAttribute('class', 'tick' + (major ? ' major' : ''));
      g.appendChild(ln);
    }
  }

  /* 타이머 다이얼 드래그 — 각도로 분을 고른다 */
  (function dialDrag() {
    const wrap = $('#dial-wrap');
    let dragging = false;
    function setFromEvent(ev) {
      const r = wrap.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const dx = ev.clientX - cx, dy = ev.clientY - cy;
      let deg = Math.atan2(dx, -dy) * 180 / Math.PI;
      if (deg < 0) deg += 360;
      let minutes = Math.round(deg / 6);
      if (minutes === 0) minutes = 60;
      minutes = Math.max(1, Math.min(60, minutes));
      setTimerDuration(minutes * 60000);
    }
    wrap.addEventListener('pointerdown', ev => {
      if (timer.running) return;
      dragging = true;
      try { wrap.setPointerCapture(ev.pointerId); } catch (e) {}
      setFromEvent(ev);
      ev.preventDefault();
    });
    wrap.addEventListener('pointermove', ev => {
      if (!dragging || timer.running) return;
      setFromEvent(ev);
    });
    const stop = () => { dragging = false; };
    wrap.addEventListener('pointerup', stop);
    wrap.addEventListener('pointercancel', stop);
    wrap.addEventListener('lostpointercapture', stop);
  })();

  /* ============================ 울림 ============================ */
  const ringRoot = $('#ring-root');
  let ringState = null;
  let snooze = null;

  function showRing(kind, time, label, soundId, opts) {
    opts = opts || {};
    ringState = {
      kind: kind, time: time, label: label, soundId: soundId, meridiem: opts.meridiem || '',
      alarm: opts.alarm || null, snooze: opts.snooze !== false, duration: opts.duration || 0
    };
    ringRoot.innerHTML =
      '<div class="ring-top"><div class="ring-kind">' + kind + '</div></div>' +
      '<div class="ring-clock">' +
      '<div class="ring-glow" aria-hidden="true"></div>' +
      (opts.meridiem ? '<div class="ring-meridiem">' + opts.meridiem + '</div>' : '') +
      '<div class="ring-time">' + time + '</div>' +
      '<div class="ring-label">' + label + '</div>' +
      '</div>' +
      '<div class="ring-actions">' +
      (ringState.snooze ? '<button type="button" data-act="snooze">다시 알림</button>' : '') +
      '<button type="button" class="primary" data-act="stop" data-testid="ring-stop">중단</button>' +
      '</div>';
    ringRoot.classList.add('on');
    document.body.classList.add('ringing');
    Snd.play(soundId, { loop: true });
    notifyRing(kind, (label ? label + ' · ' : '') + time);
    const stopBtn = ringRoot.querySelector('[data-act="stop"]');
    if (stopBtn) stopBtn.addEventListener('click', stopRing);
    const snBtn = ringRoot.querySelector('[data-act="snooze"]');
    if (snBtn) snBtn.addEventListener('click', snoozeRing);
  }

  function stopRing() {
    const st = ringState;
    ringState = null;
    Snd.stop(0.5);
    ringRoot.classList.remove('on');
    ringRoot.innerHTML = '';
    document.body.classList.remove('ringing');
    if (!st) return;
    if (st.alarm) {
      const a = state.alarms.find(x => x.id === st.alarm.id);
      if (a && (!a.days || !a.days.length)) {
        a.on = false;
        save();
        renderAlarms();
      }
    }
    if (st.kind === '타이머') {
      timer.remaining = timer.duration;
      paintTimer();
    }
  }

  function snoozeRing() {
    const st = ringState;
    if (!st) return;
    stopRing();
    snooze = {
      at: Date.now() + 9 * 60 * 1000,
      kind: st.kind, time: st.time, label: st.label, meridiem: st.meridiem,
      soundId: st.soundId, alarm: st.alarm, duration: st.duration
    };
    toast('9분 후에 다시 알려 드릴게요');
  }

  function checkSnooze() {
    if (!snooze) return;
    if (Date.now() < snooze.at) return;
    const s = snooze;
    snooze = null;
    showRing(s.kind, s.time, s.label, s.soundId,
      { alarm: s.alarm, snooze: true, duration: s.duration, meridiem: s.meridiem });
  }

  function checkAlarms(now) {
    const h = now.getHours(), m = now.getMinutes(), dow = now.getDay();
    const dayKey = now.getFullYear() + '-' + (now.getMonth() + 1) + '-' + now.getDate();

    // 수면 | 기상
    const w = state.wake;
    if (w && w.on && w.h === h && w.m === m) {
      const wkey = 'wake|' + dayKey + '|' + h + ':' + m;
      if (w.lastFired !== wkey) {
        w.lastFired = wkey;
        save();
        showRing('알람', alarmClock(w), '기상', w.sound || 'early-riser',
          { snooze: true, meridiem: w.h < 12 ? '오전' : '오후' });
      }
    }

    state.alarms.slice().forEach(a => {
      if (!a.on || a.h !== h || a.m !== m) return;
      if (a.days && a.days.length && a.days.indexOf(dow) < 0) return;
      const key = a.id + '|' + dayKey + '|' + h + ':' + m;
      if (a.lastFired === key) return;
      a.lastFired = key;
      save();
      showRing('알람', alarmClock(a), a.label || '알람', a.sound || state.alarmSound,
        { alarm: a, snooze: a.snooze !== false, meridiem: a.h < 12 ? '오전' : '오후' });
    });
  }

  function notifyRing(title, body) {
    try {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const n = new Notification(title, {
        body: body, icon: './icons/icon-192.png', badge: './icons/icon-192.png',
        tag: 'clock-alert', silent: true, requireInteraction: false
      });
      setTimeout(() => { try { n.close(); } catch (e) {} }, 30000);
      n.onclick = () => { try { window.focus(); n.close(); } catch (e) {} };
    } catch (e) { /* 알림을 못 띄워도 소리는 난다 */ }
  }

  /* 알림 권한 */
  function refreshNotifyButton() {
    const btn = $('#btn-notify');
    if (!('Notification' in window)) {
      btn.hidden = true;
      $('#alarm-note').textContent = '이 브라우저는 알림을 지원하지 않습니다. 창을 열어 두면 소리로 알려 드립니다.';
      return;
    }
    if (Notification.permission === 'granted') {
      btn.hidden = true;
      $('#alarm-note').textContent = '알람이 울리면 알림도 함께 옵니다.';
    } else if (Notification.permission === 'denied') {
      btn.hidden = true;
      $('#alarm-note').textContent = '브라우저에서 알림이 꺼져 있습니다. 창을 열어 두면 소리로 알려 드립니다.';
    } else {
      btn.hidden = false;
      $('#alarm-note').textContent = '이 창을 열어 둔 동안 알람이 울립니다.';
    }
  }
  $('#btn-notify').addEventListener('click', () => {
    try {
      Notification.requestPermission().then(() => refreshNotifyButton());
    } catch (e) { refreshNotifyButton(); }
  });

  /* ============================ 토스트 ============================ */
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('on'), 2200);
  }

  /* ============================ 루프 ============================ */
  function frame() {
    if (sw.running || sw.mode === 'analog') paintStopwatch();
    if (timer.running) {
      const left = timer.endsAt - Date.now();
      timer.remaining = Math.max(0, left);
      if (left <= 0) timerComplete();
      else paintTimer();
    }
    requestAnimationFrame(frame);
  }

  function tick() {
    const now = new Date();
    updateWorld(now);
    checkAlarms(now);
    checkSnooze();
    if (timer.running) paintTimer();
  }

  /* ============================ 시작 ============================ */
  function boot() {
    load();
    buildSwDial();
    buildTimerDial();
    buildTimerWheel();
    renderWorld();
    renderAlarms();
    paintRecent();
    swButtons();
    sw.domMode = null;
    paintStopwatch();
    applySwMode();
    paintTimer();
    paintTimerLabel();
    $('#timer-sound-name').textContent = Snd.nameOf(state.timerSound);
    refreshNotifyButton();
    setTab('world');
    requestAnimationFrame(frame);
    setInterval(tick, 1000);

    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => {
      document.addEventListener(ev, function once() {
        try {
          Snd.unlock();
          Snd.warm(state.alarmSound); Snd.warm(state.timerSound);
        } catch (e) {}
        document.removeEventListener(ev, once);
      }, { passive: true });
    });

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {});
      });
    }
  }

  /* 테스트·디버그용 */
  window.__clock = {
    state: state, Snd: Snd, timer: timer, sw: sw,
    setTab: setTab, renderAlarms: renderAlarms, renderWorld: renderWorld,
    showRing: showRing, stopRing: stopRing, toast: toast
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
