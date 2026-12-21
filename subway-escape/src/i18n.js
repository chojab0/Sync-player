/* ------------------------------------------------------------------ */
/* i18n — UI language (ko / ja / en) + monster voice language           */
/* ------------------------------------------------------------------ */

export const LANGS = ['ko', 'ja', 'en'];
export const LANG_LABEL = { ko: '한국어', ja: '日本語', en: 'English' };

const LS_UI = 'se_ui_lang', LS_VOICE = 'se_voice_lang';
function readLang(key, def) {
  try { const v = localStorage.getItem(key); if (LANGS.includes(v)) return v; } catch (e) { /* ignore */ }
  return def;
}
let uiLang = readLang(LS_UI, 'ko');
// monster voice language follows the UI language unless the user picked one in the settings
let voiceLang = readLang(LS_VOICE, uiLang);

const listeners = [];
export function onLangChange(fn) { listeners.push(fn); }
function emit() { for (const fn of listeners) { try { fn(); } catch (e) { /* ignore */ } } }

export function getUiLang() { return uiLang; }
export function getVoiceLang() { return voiceLang; }
export function setUiLang(l) {
  if (!LANGS.includes(l) || l === uiLang) return;
  uiLang = l; try { localStorage.setItem(LS_UI, l); } catch (e) { /* ignore */ }
  applyI18n(); emit();
}
export function setVoiceLang(l) {
  if (!LANGS.includes(l) || l === voiceLang) return;
  voiceLang = l; try { localStorage.setItem(LS_VOICE, l); } catch (e) { /* ignore */ }
  emit();
}

/* ------------------------------- UI strings ------------------------------- */
export const UI = {
  'doc.title': { ko: '지하철 탈출 · SUBWAY ESCAPE', ja: '地下鉄脱出 · SUBWAY ESCAPE', en: 'SUBWAY ESCAPE' },
  'title.brand': { ko: '지하철 탈출', ja: '地下鉄脱出', en: 'SUBWAY ESCAPE' },
  'title.kicker': { ko: 'VHS-C · 2004.08.17 · 00:17 AM', ja: 'VHS-C · 2004.08.17 · 00:17 AM', en: 'VHS-C · 2004.08.17 · 00:17 AM' },
  'title.desc': {
    ko: '막차가 떠난 <b>아오바역(青葉駅)</b>. 대합실에는 <b>1번~5번 출구</b>가 있고, 그중 <b>3곳은 괴물이 막고 있다.</b><br>진짜 탈출구 <b>2곳</b>을 찾아라. 괴물에게 쫓기면 <b>공중전화 부스 · 화장실 칸 · 코인 락커</b>에 숨어 숨을 참아 수색을 따돌리고, <b>일본 자판기</b>의 에너지 드링크를 활용해라.',
    ja: '終電が去った<b>青葉駅</b>。コンコースには<b>1〜5番出口</b>があり、そのうち<b>3か所は怪物がふさいでいる。</b><br>本物の出口<b>2か所</b>を見つけ出せ。追われたら<b>公衆電話・トイレの個室・コインロッカー</b>に隠れて息を止め、捜索をやり過ごせ。<b>日本の自販機</b>のエナジードリンクも活用しろ。',
    en: 'The last train has left <b>Aoba Station</b>. The concourse has <b>Exits 1–5</b>, and <b>three of them are blocked by monsters.</b><br>Find the <b>two real exits</b>. When chased, hide in a <b>phone booth, toilet stall or coin locker</b> and hold your breath to outlast the search — and use the <b>Japanese vending machines</b> for an energy drink.',
  },
  'title.key.move': { ko: '이동', ja: '移動', en: 'MOVE' },
  'title.key.sprint': { ko: '스프린트 · 소진 시 탈진', ja: 'スプリント・使い切ると疲労', en: 'SPRINT · exhausts stamina' },
  'title.key.jump': { ko: '점프', ja: 'ジャンプ', en: 'JUMP' },
  'title.key.look': { ko: '시선 (포인터 락)', ja: '視点（ポインタロック）', en: 'LOOK (pointer lock)' },
  'title.key.use': { ko: '자판기 · 숨기', ja: '自販機・隠れる', en: 'VEND · HIDE' },
  'title.key.pause': { ko: '일시정지', ja: '一時停止', en: 'PAUSE' },
  'title.key.touch': { ko: '모바일 자동 지원', ja: 'モバイル自動対応', en: 'TOUCH supported' },
  'title.start': { ko: '▶  게임 시작', ja: '▶  ゲーム開始', en: '▶  START GAME' },
  'title.foot': { ko: '🎧 헤드폰 권장 · 2000년대 휴대폰 / VHS 바디캠 · 괴물 3마리 순찰 중', ja: '🎧 ヘッドホン推奨 · 2000年代の携帯 / VHS ボディカム · 怪物3体が巡回中', en: '🎧 Headphones recommended · 2000s phone / VHS bodycam · 3 monsters patrolling' },
  'settings.uiLang': { ko: 'UI 언어', ja: 'UI言語', en: 'UI language' },
  'settings.voiceLang': { ko: '괴물 목소리', ja: '怪物の声', en: 'Monster voice' },

  'hud.hp': { ko: '체력 HP', ja: '体力 HP', en: 'HP' },
  'hud.stamina': { ko: '스태미나 STAMINA', ja: 'スタミナ STAMINA', en: 'STAMINA' },
  'hud.exhausted': { ko: '탈진 — 회복 중', ja: '疲労 — 回復中', en: 'EXHAUSTED — recovering' },
  'hud.sprinting': { ko: '스프린트', ja: 'スプリント', en: 'SPRINT' },
  'hud.vendRecharge': { ko: '자판기 재충전', ja: '自販機 再充填', en: 'VENDING RECHARGE' },
  'hud.objective': { ko: '출구 1~5 중 괴물이 없는 2곳을 찾아 탈출하라', ja: '出口1〜5のうち怪物がいない2か所を見つけて脱出しろ', en: 'Find the 2 exits without a monster among 1–5 and escape' },

  'prompt.vendCool': { ko: '자판기 재충전 중 · <b>{n}초</b>', ja: '自販機 再充填中 · <b>{n}秒</b>', en: 'Vending recharging · <b>{n}s</b>' },
  'prompt.vendUse': { ko: '<kbd>E</kbd> 자판기에서 음료 뽑기', ja: '<kbd>E</kbd> 自販機で飲み物を買う', en: '<kbd>E</kbd> Get a drink from the vending machine' },
  'prompt.hidePhone': { ko: '<kbd>E</kbd> 공중전화 부스에 숨기', ja: '<kbd>E</kbd> 公衆電話ボックスに隠れる', en: '<kbd>E</kbd> Hide in the phone booth' },
  'prompt.hideStall': { ko: '<kbd>E</kbd> 화장실 칸에 숨기', ja: '<kbd>E</kbd> トイレの個室に隠れる', en: '<kbd>E</kbd> Hide in the toilet stall' },
  'prompt.hideLocker': { ko: '<kbd>E</kbd> 코인 락커에 숨기', ja: '<kbd>E</kbd> コインロッカーに隠れる', en: '<kbd>E</kbd> Hide in the coin locker' },
  'prompt.hintHidePhone': { ko: 'HIDE · 公衆電話', ja: 'HIDE · 公衆電話', en: 'HIDE · PUBLIC PHONE' },
  'prompt.hintHideStall': { ko: 'HIDE · 化粧室', ja: 'HIDE · 化粧室', en: 'HIDE · RESTROOM' },
  'prompt.hintHideLocker': { ko: 'HIDE · コインロッカー', ja: 'HIDE · コインロッカー', en: 'HIDE · COIN LOCKER' },
  'prompt.hideBreathe': { ko: '숨을 죽여라…', ja: '息を殺せ…', en: 'Hold your breath…' },
  'prompt.hideApproach': { ko: '그가 가까이 온다', ja: '奴が近づいてくる', en: 'It is coming closer' },
  'prompt.leave': { ko: '<kbd>E</kbd> 은신처에서 나오기', ja: '<kbd>E</kbd> 隠れ場所から出る', en: '<kbd>E</kbd> Leave the hiding spot' },
  'prompt.hintLeave': { ko: 'LEAVE', ja: 'LEAVE', en: 'LEAVE' },

  'btn.use': { ko: '사용', ja: '使う', en: 'USE' },
  'btn.hold': { ko: '숨 참기', ja: '息止め', en: 'HOLD' },
  'btn.leave': { ko: '나오기', ja: '出る', en: 'LEAVE' },
  'btn.jump': { ko: '점프', ja: 'ジャンプ', en: 'JUMP' },
  'btn.sprint': { ko: '달리기', ja: 'ダッシュ', en: 'RUN' },
  'rhythm.hint': { ko: '링이 하얗게 빛날 때 <kbd>SPACE</kbd> / 화면 탭', ja: 'リングが白く光ったら <kbd>SPACE</kbd> / 画面タップ', en: 'When the ring flashes white <kbd>SPACE</kbd> / tap screen' },

  'toast.restart': { ko: '다시 도전 — 출구 1~5 중 괴물이 없는 2곳을 찾아라', ja: '再挑戦 — 出口1〜5のうち怪物がいない2か所を探せ', en: 'Try again — find the 2 exits without a monster among 1–5' },
  'toast.introEnd': { ko: '출구 1~5 · 괴물이 막은 출구는 봉쇄 · 은신처(E)에 숨기 · 자판기(E) 강화', ja: '出口1〜5 · 怪物がふさぐ出口は封鎖 · 隠れ場所(E)に隠れる · 自販機(E)で強化', en: 'Exits 1–5 · blocked exits are sealed · hide in a hiding spot (E) · vending machine (E) boosts you' },
  'toast.recovered': { ko: '숨을 돌렸다 — 다시 달릴 수 있다', ja: '息が整った — また走れる', en: 'Caught your breath — you can sprint again' },
  'toast.exhausted': { ko: '탈진 — 완전히 회복될 때까지 달릴 수 없다', ja: '疲労 — 完全に回復するまで走れない', en: 'Exhausted — cannot sprint until fully recovered' },
  'toast.vendCool': { ko: '자판기 재충전까지 {n}초 남음', ja: '自販機の再充填まであと{n}秒', en: 'Vending machine recharging — {n}s left' },
  'toast.vendBuff': { ko: '에너지 드링크 획득 — 10초간 체력·스프린트·회복 ×1.5', ja: 'エナジードリンク入手 — 10秒間 体力・スプリント・回復 ×1.5', en: 'Energy drink acquired — HP, sprint & recovery ×1.5 for 10s' },

  'intro1.main': { ko: '2004.08.17  00:17 — 아오바행 막차', ja: '2004.08.17  00:17 — 青葉行き終電', en: '2004.08.17  00:17 — Last train to Aoba' },
  'intro1.sub': { ko: '어두운 터널을 달리고 있다. 객차가 덜컹거린다...', ja: '暗いトンネルを走っている。車両が揺れる…', en: 'Racing through a dark tunnel. The car rattles...' },
  'intro2.main': { ko: '«다음 역은 아오바역. 아오바역 종착역입니다.»', ja: '「まもなく青葉、青葉終点です。」', en: '“Next stop is Aoba. This is the final stop.”' },
  'intro2.sub': { ko: '속도가 줄어들며 바깥 불빛이 느려진다...', ja: '速度が落ち、窓の光がゆっくりになっていく…', en: 'The train slows, the lights outside drag past...' },
  'intro3.main': { ko: '아오바역 青葉駅 — 00:17 AM', ja: '青葉駅 — 00:17 AM', en: 'AOBA STATION 青葉駅 — 00:17 AM' },
  'intro3.sub': { ko: '최종 열차가 막 도착했다. 문이 열리고 있다...', ja: '終電が到着した。ドアが開いていく…', en: 'The last train has just arrived. The doors are opening...' },
  'intro4.main': { ko: '문이 열렸다 — 승강장으로 내려가라', ja: 'ドアが開いた — ホームへ降りろ', en: 'The doors are open — step out onto the platform' },
  'intro4.sub': { ko: '출구 1~5 중 괴물이 없는 2곳을 찾아 탈출하라', ja: '出口1〜5のうち怪物がいない2か所を見つけて脱出しろ', en: 'Find the 2 exits without a monster among 1–5 and escape' },

  'pause.kicker': { ko: 'PAUSED · 00:17 AM', ja: 'PAUSED · 00:17 AM', en: 'PAUSED · 00:17 AM' },
  'pause.title': { ko: '일시정지', ja: '一時停止', en: 'PAUSED' },
  'pause.desc': { ko: '화면을 다시 클릭하면 계속됩니다.<br>괴물들이 당신을 기다리고 있다...', ja: '画面をもう一度クリックすると再開します。<br>怪物たちが待っている…', en: 'Click the screen again to resume.<br>The monsters are waiting for you...' },
  'pause.resume': { ko: '계속하기', ja: '再開', en: 'RESUME' },
  'pause.restart': { ko: '다시 시작', ja: '最初から', en: 'RESTART' },

  'death.kicker': { ko: 'SIGNAL LOST · 아오바역', ja: 'SIGNAL LOST · 青葉駅', en: 'SIGNAL LOST · AOBA STATION' },
  'death.title': { ko: '사망', ja: '死亡', en: 'YOU DIED' },
  'death.desc': { ko: '당신은 아오바역에서 발견되었다.', ja: 'あなたは青葉駅で見つかった。', en: 'You were found in Aoba Station.' },
  'death.retry': { ko: '다시 도전', ja: 'リトライ', en: 'TRY AGAIN' },
  'stats.survive': { ko: '생존 시간', ja: '生存時間', en: 'Survived' },
  'stats.blocked': { ko: '발견한 봉쇄 출구', ja: '見つけた封鎖出口', en: 'Blocked exits found' },
  'stats.blockedV': { ko: '{n}곳', ja: '{n}か所', en: '{n}' },
  'stats.vend': { ko: '자판기 사용', ja: '自販機の使用', en: 'Vending machines used' },
  'stats.vendV': { ko: '{n}회', ja: '{n}回', en: '{n}' },
  'stats.exitV': { ko: '{n}번 출구', ja: '{n}番出口', en: 'Exit {n}' },

  'win.kicker': { ko: 'ESCAPED · 00:17 AM', ja: 'ESCAPED · 00:17 AM', en: 'ESCAPED · 00:17 AM' },
  'win.title': { ko: '탈출 성공', ja: '脱出成功', en: 'ESCAPED' },
  'win.desc': { ko: '계단 끝에서 차가운 밤공기가 쏟아져 들어온다.<br>당신은 아오바역을 빠져나왔다.', ja: '階段の先から冷たい夜風が吹き込んでくる。<br>あなたは青葉駅を抜け出した。', en: 'Cold night air pours down the stairs.<br>You made it out of Aoba Station.' },
  'win.again': { ko: '다시 하기', ja: 'もう一度', en: 'PLAY AGAIN' },
  'stats.time': { ko: '탈출 시간', ja: '脱出時間', en: 'Escape time' },
  'stats.exit': { ko: '탈출한 출구', ja: '脱出した出口', en: 'Exit used' },
  'stats.hp': { ko: '남은 체력', ja: '残り体力', en: 'HP left' },
};

/* placeholders in English titles */
const KO_JA_FALLBACK = null;
void KO_JA_FALLBACK;

export function t(key, vars) {
  const row = UI[key];
  let s = row ? (row[uiLang] || row.ko) : key;
  if (vars) for (const k in vars) s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(vars[k]));
  return s;
}

export function tLang(key, lang) {
  const row = UI[key];
  return row ? (row[lang] || row.ko) : key;
}

/* --------------------------- monster speech lines --------------------------- */
/* key: same ids as the voice clips v_{lang}_{key}.mp3                          */
export const MONSTER_LINES = {
  chase1: { ko: '어디 숨었니...?', ja: 'どこに隠れた…？', en: 'Where are you hiding...?' },
  chase2: { ko: '잡았다...!', ja: '見つけたぞ…！', en: 'Got you...!' },
  chase3: { ko: '도망쳐 봤자 소용없어...', ja: '逃げても無駄だ…', en: "Running won't help you..." },
  chase4: { ko: '이리 와... 내가 찾아줄게...', ja: 'こっちへおいで…見つけてあげる…', en: "Come here... I'll find you..." },
  chase5: { ko: '너 거기 있구나...?', ja: 'そこにいるな…？', en: "I know you're hiding in there..." },
  chase6: { ko: '뛰어봤자 내 손바닥 안이야!', ja: '逃げても俺の手のひらの中だ！', en: "You're still in the palm of my hand!" },
  hide: { ko: '어디 숨었나~ 숨소리 다 들리는데~', ja: 'どこに隠れた〜？息づかいが聞こえるぞ〜', en: 'Where did you hide~? I can hear you breathing~' },
  vend: { ko: '목마른가 보네~ 천천히 마셔~', ja: '喉が渇いたか〜？ゆっくり飲め〜', en: 'Thirsty, huh~? Drink up, nice and slow~' },
  flash: { ko: '눈부시네~', ja: 'まぶしいな〜', en: 'So bright~' },
  train: { ko: '거기 숨으면 못 찾을 줄 알았지?', ja: 'そこに隠れれば見つからないと思ったか？', en: 'You thought hiding there would keep me away?' },
  search: { ko: '나와... 나와!', ja: '出てこいよ…出てこい！', en: 'Come out... come out!' },
  blocked: { ko: '꺼져...!', ja: '帰れ…！', en: 'Turn back...!' },
};
export const CHASE_LINE_KEYS = ['chase1', 'chase2', 'chase3', 'chase4', 'chase5', 'chase6'];

export function monsterLine(key, lang) {
  const row = MONSTER_LINES[key];
  if (!row) return '';
  return row[lang] || row.ko;
}

/* --------------------------- auto text binding --------------------------- */
let bound = false;
export function applyI18n() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = uiLang === 'ja' ? 'ja' : uiLang === 'en' ? 'en' : 'ko';
  const titleEl = document.querySelector('title');
  if (titleEl) titleEl.textContent = t('doc.title');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const html = t(key);
    if (el.hasAttribute('data-i18n-html')) el.innerHTML = html;
    else el.textContent = html;
    if (el.classList.contains('brand-title')) el.setAttribute('data-text', el.textContent);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))));
  document.querySelectorAll('[data-i18n-kbd]').forEach((el) => {
    // <kbd> inside translated html: values already include <kbd>
    el.innerHTML = t(el.getAttribute('data-i18n-kbd'));
  });
  for (const sel of ['sel-ui-lang', 'sel-ui-lang-p']) { const el = document.getElementById(sel); if (el && el.value !== uiLang) el.value = uiLang; }
  for (const sel of ['sel-voice-lang', 'sel-voice-lang-p']) { const el = document.getElementById(sel); if (el && el.value !== voiceLang) el.value = voiceLang; }
  bound = true;
}
export function bindLangSelectors() {
  const pairs = [['sel-ui-lang', setUiLang], ['sel-ui-lang-p', setUiLang], ['sel-voice-lang', setVoiceLang], ['sel-voice-lang-p', setVoiceLang]];
  for (const [id, fn] of pairs) {
    const el = document.getElementById(id);
    if (!el) continue;
    el.value = id.startsWith('sel-ui') ? uiLang : voiceLang;
    el.addEventListener('change', () => { fn(el.value); audioBeepHint(); });
  }
  applyI18n();
}
function audioBeepHint() { /* optional beep hook set by main */ if (typeof window !== 'undefined' && window.__SE_UI_BEEP__) window.__SE_UI_BEEP__(); }
void bound;
