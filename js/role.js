(window.TM_DEFS = window.TM_DEFS || {})['role'] = function (TM) {
/* ===== 상황 대화 (역할극) — 필요할 때만 불러오는 모듈 =====
   한국어 대본만 들고 있다가, 고른 언어로 처음 한 번 번역해서 기기에 저장한다.
   상대 대사는 들려주고, 내 차례에는 뜻을 보고 그 언어로 말한다. */
var esc = TM.esc, T = TM.T, ICON = TM.ICON;

(function () {
  var O = {
    rp_title: ['상황 대화', 'Role-play', 'ロールプレイ', '情景对话', '情境對話'],
    rp_desc: ['상대 말을 듣고, 내 차례에는 뜻을 보고 그 언어로 말해 보세요. 막히면 힌트를 누르세요.', 'Listen to the other person. On your turn, read the meaning and say it in the language. Stuck? Tap Hint.', '相手の言葉を聞き、自分の番では意味を見てその言語で言いましょう。', '先听对方说，轮到你时看意思用该语言说出来。', '先聽對方說，輪到你時看意思用該語言說出來。'],
    rp_lang: ['연습할 언어', 'Language', '言語', '语言', '語言'],
    rp_swap: ['역할 바꾸기', 'Swap roles', '役を交代', '交换角色', '交換角色'],
    rp_you: ['나', 'You', '自分', '我', '我'],
    rp_them: ['상대', 'Partner', '相手', '对方', '對方'],
    rp_hint: ['힌트', 'Hint', 'ヒント', '提示', '提示'],
    rp_next: ['다음 ▶', 'Next ▶', '次へ ▶', '下一句 ▶', '下一句 ▶'],
    rp_say: ['🎤 말하기', '🎤 Speak', '🎤 話す', '🎤 说', '🎤 說'],
    rp_wait: ['대본을 번역하는 중…', 'Translating the script…', '台本を翻訳中…', '正在翻译台词…', '正在翻譯台詞…'],
    rp_fail: ['번역하지 못했어요. 인터넷 연결을 확인해 주세요.', 'Could not translate. Check your connection.', '翻訳できませんでした。', '翻译失败，请检查网络。', '翻譯失敗，請檢查網路。'],
    rp_end: ['대화 완료! 내 차례 평균 {n}점', 'Finished! Your average: {n}', '完了！平均 {n} 点', '完成！平均 {n} 分', '完成！平均 {n} 分'],
    rp_again: ['처음부터', 'Start over', '最初から', '重新开始', '重新開始'],
    rp_list: ['다른 상황', 'Other scenes', '他の場面', '其他情景', '其他情境']
  };
  var langs = ['ko', 'en', 'ja', 'zhs', 'zht'];
  for (var k in O) langs.forEach(function (l, i) { if (TM.STR[l]) TM.STR[l][k] = O[k][i]; });
})();

/* 대본: [제목(ko), 제목(en), 대사들] — 'A'는 상대, 'B'는 나 (역할 바꾸기로 뒤집힘) */
var SC = [
  ['카페에서 주문하기', 'Ordering at a café', ['A안녕하세요, 무엇을 드릴까요?', 'B아이스 아메리카노 한 잔 주세요.', 'A사이즈는 어떻게 해 드릴까요?', 'B큰 걸로 주세요.', 'A드시고 가세요, 가져가세요?', 'B가져갈게요. 카드로 계산할게요.']],
  ['길 묻기', 'Asking for directions', ['B실례합니다. 지하철역이 어디에 있어요?', 'A이 길로 쭉 가다가 오른쪽으로 도세요.', 'B걸어서 얼마나 걸려요?', 'A오 분쯤 걸려요.', 'B정말 감사합니다.', 'A천만에요. 좋은 하루 보내세요.']],
  ['식당에서', 'At a restaurant', ['A몇 분이세요?', 'B두 명이에요.', 'A이쪽으로 앉으세요. 주문하시겠어요?', 'B추천 메뉴가 뭐예요?', 'A오늘은 생선 요리가 맛있어요.', 'B그럼 그걸로 두 개 주세요.']],
  ['호텔 체크인', 'Hotel check-in', ['B체크인하려고 하는데요. 예약했어요.', 'A성함이 어떻게 되세요?', 'B김민수예요.', 'A여권 좀 보여 주시겠어요?', 'B여기 있어요. 아침 식사는 몇 시부터예요?', 'A일곱 시부터 열 시까지예요.']],
  ['옷 가게에서', 'Shopping for clothes', ['B이거 얼마예요?', 'A삼만 원이에요.', 'B다른 색도 있어요?', 'A검은색하고 흰색이 있어요.', 'B흰색으로 입어 봐도 돼요?', 'A네, 탈의실은 저쪽이에요.']],
  ['처음 만난 사람과 인사', 'Meeting someone new', ['A처음 뵙겠습니다. 저는 안나예요.', 'B반가워요. 저는 토마스예요. 한국에서 왔어요.', 'A여기는 무슨 일로 오셨어요?', 'B여행하러 왔어요.', 'A즐거운 여행 되세요.', 'B고마워요. 다음에 또 만나요.']],
  ['택시 타기', 'Taking a taxi', ['A어디로 가세요?', 'B공항으로 가 주세요.', 'A고속도로로 갈까요?', 'B네, 빨리 가 주세요. 비행기가 두 시예요.', 'A걱정 마세요. 시간은 충분해요.', 'B감사합니다. 영수증 주세요.']],
  ['약국에서', 'At the pharmacy', ['A어디가 불편하세요?', 'B어제부터 머리가 아프고 열이 나요.', 'A약 드신 적 있어요?', 'B아니요, 아직 안 먹었어요.', 'A이 약을 하루 세 번 식후에 드세요.', 'B알겠습니다. 감사합니다.']],
  ['친구와 약속 잡기', 'Making plans with a friend', ['B이번 주말에 시간 있어?', 'A토요일 오후는 괜찮아. 왜?', 'B같이 영화 보러 갈래?', 'A좋아! 몇 시에 만날까?', 'B세 시에 역 앞에서 보자.', 'A그래, 그때 봐!']]
];

var R = null; /* { lang, sc, swap, lines:[{who,ko,mean,t}], i, scores } */
function box() { return document.getElementById('rcard'); }
function canLangs() {
  return TM.LANGS.filter(function (l) { return l.id !== 'ko' && l.id !== 'nan' && TM.visible(l); });
}
function cacheKey(lang, si) { return 'rp:' + lang + ':' + si; }

function list() {
  TM.stopAll();
  var ls = canLangs(), cur = R && R.lang && ls.some(function (l) { return l.id === R.lang; }) ? R.lang : (document.getElementById('rlang').value || (ls[0] && ls[0].id));
  if (!ls.some(function (l) { return l.id === cur; }) && ls[0]) cur = ls[0].id;
  R = { lang: cur };
  var h = '<div class="sub" style="margin-top:10px">' + esc(T('rp_desc')) + '</div>' +
    '<label class="sub">' + esc(T('rp_lang')) + ' <select id="rplang">' + ls.map(function (l) { return '<option value="' + l.id + '"' + (l.id === cur ? ' selected' : '') + '>' + esc(TM.LN(l)) + '</option>'; }).join('') + '</select></label><div style="margin-top:6px">';
  SC.forEach(function (s, i) { h += '<button class="b-ghost" style="width:100%;margin:3px 0;text-align:left" data-act="rpgo" data-i="' + i + '">🎭 ' + esc(TM.isKo() ? s[0] : s[1]) + '</button>'; });
  box().innerHTML = h + '</div>';
}

/* 대본 번역: DeepL이 되면 한 번에(앞뒤 대사를 참고로), 아니면 한 줄씩 */
function translate(si, lang) {
  var key = cacheKey(lang, si);
  try { var c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && c.t && c.m && c.p) return Promise.resolve(c); } catch (e) {}
  var L = TM.byId(lang), ko = SC[si][2].map(function (x) { return x.slice(1); }), ctx = SC[si][0] + ': ' + ko.join(' ');
  var UL = TM.byId(TM.ui()) || TM.byId('ko');
  function batch(to) {
    var m = TM.dl.map;
    if (TM.dl.can('ko', to) && m[to]) return TM.dl.post({ texts: ko, target: m[to][0], source: 'KO', context: ctx }).then(function (j) {
      if (j && Array.isArray(j.texts) && j.texts.length === ko.length) return j.texts;
      return each(to);
    });
    return each(to);
  }
  function each(to) { return Promise.all(ko.map(function (s) { return TM.mm(s, 'ko', to); })); }
  return Promise.all([batch(L.mm), UL.id === 'ko' ? Promise.resolve(ko) : batch(UL.mm)]).then(function (v) {
    if (!v[0] || v[0].some(function (x) { return !x; })) throw 'fail';
    /* 대사마다 발음 표기 (중국어 병음, 대만 주음, 일본어 로마자, 그 밖의 언어 IPA 또는 로마자) */
    return Promise.all(v[0].map(function (t) { return TM.pronOf(lang, t).catch(function () { return ''; }); })).then(function (p) {
      var o = { t: v[0], m: v[1], p: p };
      if (p.some(Boolean)) try { localStorage.setItem(key, JSON.stringify(o)); } catch (e) {}
      return o;
    });
  });
}

function start(si) {
  var lang = (document.getElementById('rplang') || {}).value || R.lang, swap = R && R.swap && R.si === si;
  R = { lang: lang, si: si, swap: !!swap, i: 0, scores: [], shown: {} };
  box().innerHTML = '<div class="sub" style="padding:12px 0">' + esc(T('rp_wait')) + '</div>';
  var me = R;
  translate(si, lang).then(function (o) {
    if (R !== me) return;
    R.lines = SC[si][2].map(function (x, k) { var who = x[0] === 'B' ? 'me' : 'them'; if (R.swap) who = who === 'me' ? 'them' : 'me'; return { who: who, t: o.t[k], mean: o.m[k], p: (o.p && o.p[k]) || '' }; });
    draw(); turn();
  }).catch(function () { if (R === me) box().innerHTML = '<div class="sub" style="padding:12px 0">' + esc(T('rp_fail')) + '</div><button data-act="role">' + esc(T('rp_list')) + '</button>'; });
}

function bubble(x, k, active) {
  var L = TM.byId(R.lang), mine = x.who === 'me', rtl = L.rtl ? ' dir="rtl"' : '';
  var showT = !mine || k < R.i || R.shown[k];
  var h = '<div class="item" style="' + (mine ? 'margin-left:18%;border-left:3px solid #c0392b' : 'margin-right:18%;border-left:3px solid #2c3e50') + ';padding-left:8px' + (active ? '' : ';opacity:.75') + '">' +
    '<div class="sub">' + esc(T(mine ? 'rp_you' : 'rp_them')) + (k < R.i && mine && R.scores[k] != null ? ' · ' + R.scores[k] + esc(T('s_pts')) : '') + '</div>';
  if (mine) h += '<div style="font-size:15px">' + esc(x.mean) + '</div>';
  if (showT) h += '<div class="tgt serif"' + rtl + '>' + esc(x.t) + '</div>' + (x.p ? '<div class="pr">' + esc(x.p) + '</div>' : '');
  if (!mine) h += '<div class="sub">' + esc(x.mean) + '</div>';
  if (active && mine) h += '<div class="row" style="margin-top:6px"><button class="b-red small grow" data-act="rpsay">' + esc(T('rp_say')) + '</button>' +
    (R.shown[k] ? '' : '<button class="b-ghost small" data-act="rphint">' + esc(T('rp_hint')) + '</button>') +
    '<button class="b-ink small" data-act="rplisten" data-k="' + k + '">' + ICON.spk + '</button><button class="b-ghost small" data-act="rpnext">' + esc(T('rp_next')) + '</button></div><div class="pan" id="rppan" hidden></div>';
  if (!active && !mine) h += '<button class="b-ghost small" data-act="rplisten" data-k="' + k + '">' + ICON.spk + '</button>';
  return h + '</div>';
}
function draw() {
  var s = SC[R.si], h = '<div class="row" style="margin-top:10px"><b class="grow">🎭 ' + esc(TM.isKo() ? s[0] : s[1]) + ' · ' + esc(TM.LN(TM.byId(R.lang))) + '</b>' +
    '<button class="b-ghost small" data-act="rpswap">' + esc(T('rp_swap')) + '</button><button class="b-ghost small" data-act="role">' + esc(T('rp_list')) + '</button></div>';
  for (var k = 0; k <= Math.min(R.i, R.lines.length - 1); k++) h += bubble(R.lines[k], k, k === R.i);
  if (R.i >= R.lines.length) {
    var sc = R.scores.filter(function (x) { return x != null; }), avg = sc.length ? Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length) : 0;
    h += '<div class="flash"><div class="big serif">' + esc(T('rp_end', { n: avg })) + '</div></div><div class="row"><button class="grow" data-act="rpgo" data-i="' + R.si + '">' + esc(T('rp_again')) + '</button><button class="b-ghost grow" data-act="rpswap">' + esc(T('rp_swap')) + '</button></div>';
  }
  box().innerHTML = h;
  var last = box().querySelector('.item:last-of-type');
  if (last && last.scrollIntoView) try { last.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
}
/* 상대 차례면 들려주고 자동으로 다음 */
function turn() {
  if (!R || !R.lines || R.i >= R.lines.length) return;
  var x = R.lines[R.i], me = R, k = R.i;
  if (x.who !== 'them') return;
  TM.speakP(x.t, TM.byId(R.lang), 0.9).then(function (ms) {
    if (ms < 0 || R !== me || R.i !== k) return;
    setTimeout(function () { if (R === me && R.i === k) { R.i++; draw(); turn(); } }, 500);
  });
}

TM.acts.role = function () { list(); };
TM.acts.rpgo = function (b) { start(+b.dataset.i); };
TM.acts.rpswap = function () { if (!R || R.si == null) return; var si = R.si; R.swap = !R.swap; var sw = R.swap; R = { lang: R.lang, si: si, swap: sw }; start(si); };
TM.acts.rphint = function () { if (!R) return; R.shown[R.i] = 1; draw(); };
TM.acts.rplisten = function (b) { if (R && R.lines) TM.speakP(R.lines[+b.dataset.k].t, TM.byId(R.lang)); };
TM.acts.rpnext = function () { if (!R) return; TM.stopAll(); R.i++; draw(); turn(); };
TM.acts.rpsay = function () {
  if (!R) return;
  var k = R.i, x = R.lines[k], me = R, pan = document.getElementById('rppan');
  TM.runFollow(R.lang, x.t, pan, 'data-act="rpsay"', '', function (sc) {
    if (R !== me || R.i !== k) return;
    R.scores[k] = R.scores[k] == null ? sc : Math.max(R.scores[k], sc);
    if (sc >= 60) setTimeout(function () { if (R === me && R.i === k) { R.shown[k] = 1; R.i++; draw(); turn(); } }, 1600);
  });
};
};
