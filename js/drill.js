(window.TM_DEFS = window.TM_DEFS || {})['drill'] = function (TM) {
/* ===== 말하기 훈련 (필요할 때만 불러오는 모듈) =====
   1) 쉐도잉: 느리게 듣고 바로 따라 말하기 → 잘하면 속도를 0.7 → 0.85 → 1.0 으로 올림
   2) 끝에서부터 쌓기: 문장 끝 덩어리부터 하나씩 앞으로 붙여 가며 말하기
   3) 녹음 비교: 원어민 소리 ↔ 내 녹음 번갈아 듣기 (+ 성조 언어는 내 음높이 그래프)
   4) 듣기만 하기(출퇴근): 뜻 → 말할 틈 → 외국어 두 번
   5) 자주 틀리는 소리 · 말하기 속도 기록
   이 파일은 번역부와 상관없이 TM.* 로 내보낸 기능만 쓴다. */
var esc = TM.esc, T = TM.T, S = TM.S, ICON = TM.ICON;

/* --- 문구 (없는 언어는 영어로) --- */
(function () {
  var O = {
    d_shadow: ['쉐도잉', 'Shadowing', 'シャドーイング', '跟读', '跟讀'],
    d_build: ['끝에서부터 쌓기', 'Build from the end', '後ろから積み上げ', '从句尾叠加', '從句尾疊加'],
    d_cmp: ['녹음 비교', 'Compare recording', '録音比較', '录音对比', '錄音對比'],
    d_sh_desc: ['들려주는 문장을 듣자마자 따라 말하세요. 75점을 넘으면 속도가 올라가요.', 'Repeat right after you hear it. Score 75+ to speed up.', '聞いたらすぐに続けて言いましょう。75点以上で速くなります。', '听完马上跟着说。75分以上就加快速度。', '聽完馬上跟著說。75分以上就加快速度。'],
    d_bu_desc: ['문장 끝부분부터 짧게 말하고, 앞 덩어리를 하나씩 붙여요. 70점을 넘으면 다음 단계로 가요.', 'Say the end first, then add one chunk at a time. Score 70+ to move on.', '文末から言い、前の部分を一つずつ足します。70点以上で次へ。', '先说句尾，再一块一块往前加。70分以上进入下一步。', '先說句尾，再一塊一塊往前加。70分以上進入下一步。'],
    d_cmp_desc: ['내 목소리를 녹음해서 원어민 소리와 번갈아 들어 보세요.', 'Record yourself and listen back against the native audio.', '自分の声を録音して、お手本と聞き比べましょう。', '录下自己的声音，和标准发音交替听。', '錄下自己的聲音，和標準發音交替聽。'],
    d_go: ['▶ 듣고 따라 말하기', '▶ Listen, then say it', '▶ 聞いて言う', '▶ 听后跟读', '▶ 聽後跟讀'],
    d_up: ['잘했어요! 속도를 올려요', 'Nice! Speeding up', 'いいですね！速くします', '很好！加快速度', '很好！加快速度'],
    d_next: ['좋아요! 한 덩어리 더 붙여요', 'Good! Adding the next chunk', 'いいですね！次を足します', '很好！再加一块', '很好！再加一塊'],
    d_done: ['완성! 원래 속도로 문장 전체를 말했어요', 'Done! You said the whole sentence at full speed', '完成！文全体を普通の速さで言えました', '完成！你用正常速度说出了整句', '完成！你用正常速度說出了整句'],
    d_step: ['단계', 'Step', 'ステップ', '步骤', '步驟'],
    d_flu: ['말하기 속도: 원어민의 {n}%', 'Speaking pace: {n}% of native', '話す速さ：ネイティブの{n}%', '语速：母语者的{n}%', '語速：母語者的{n}%'],
    d_flu_slow: ['조금 더 이어서 말해 보세요', 'Try to keep it flowing', 'もう少し続けて言ってみましょう', '试着说得更连贯', '試著說得更連貫'],
    d_rec: ['🎙 녹음 (최대 10초)', '🎙 Record (up to 10 s)', '🎙 録音（最大10秒）', '🎙 录音（最多10秒）', '🎙 錄音（最多10秒）'],
    d_recing: ['녹음 중… 말이 끝나면 멈춤을 누르세요', 'Recording… tap Stop when done', '録音中…終わったら停止', '录音中…说完请按停止', '錄音中…說完請按停止'],
    d_native: ['원어민', 'Native', 'お手本', '标准', '標準'],
    d_me: ['내 소리', 'Me', '自分', '我的', '我的'],
    d_both: ['번갈아 듣기', 'Back to back', '交互に聞く', '交替听', '交替聽'],
    d_pitch: ['내 음높이 (높을수록 위)', 'My pitch (higher = up)', '自分の音の高さ', '我的音高（越高越上）', '我的音高（越高越上）'],
    d_nomic: ['이 브라우저에서는 녹음할 수 없어요', 'Recording is not available in this browser', 'このブラウザでは録音できません', '此浏览器无法录音', '此瀏覽器無法錄音'],
    c_title: ['듣기만 하기', 'Listen-only', '聞くだけ', '只听', '只聽'],
    c_desc: ['뜻을 들려준 뒤 잠깐 멈춰요. 그때 소리 내어 말해 보세요. 이어서 정답을 두 번 들려줘요. 화면은 켜 두세요.', 'You hear the meaning, then a pause: say it aloud. Then the answer plays twice. Keep the screen on.', '意味の後に間があります。声に出して言ってみましょう。その後、正解が2回流れます。画面はつけたままに。', '先听意思，停顿时说出来，然后正确答案播放两遍。请保持屏幕常亮。', '先聽意思，停頓時說出來，然後正確答案播放兩遍。請保持螢幕常亮。'],
    c_say: ['말해 보세요…', 'Say it…', '言ってみて…', '说说看…', '說說看…'],
    c_none: ['뜻이 저장된 문장·단어가 없어요. 학습장에 저장한 뒤 써 보세요.', 'No saved items with a meaning yet. Save some to your notebook first.', '意味付きの保存項目がありません。', '还没有带意思的收藏。', '還沒有帶意思的收藏。'],
    c_stop: ['■ 멈추기', '■ Stop', '■ 停止', '■ 停止', '■ 停止'],
    c_end: ['다 들었어요!', 'All done!', '終わりました！', '全部听完了！', '全部聽完了！'],
    wk_none: ['아직 기록이 없어요. 따라 말하기를 하면 쌓여요.', 'Nothing yet. It builds up as you practise speaking.', 'まだ記録がありません。', '还没有记录。', '還沒有記錄。'],
    wk_desc: ['따라 말하기에서 자주 빠지거나 틀린 부분이에요. 눌러서 들어 보세요.', 'Parts you often miss when speaking. Tap to hear them.', 'よく抜けたり間違えたりする部分です。タップで再生。', '跟读时常漏或说错的部分。点一下可听。', '跟讀時常漏或說錯的部分。點一下可聽。'],
    d_reg: ['말투', 'Register', '話し方', '语气', '語氣'],
    d_reg_desc: ['같은 말을 정중한 말투와 편한 말투로 비교해요. 상대에 맞게 골라 말해 보세요.', 'Compare a polite and a casual version of the same sentence. Pick the one that fits who you talk to.', '同じ内容を丁寧な話し方とくだけた話し方で比べます。', '比较同一句话的礼貌说法和随意说法。', '比較同一句話的禮貌說法和隨意說法。'],
    d_formal: ['정중하게 (처음 본 사람·윗사람)', 'Polite (strangers, elders)', '丁寧（初対面・目上）', '礼貌（陌生人、长辈）', '禮貌（陌生人、長輩）'],
    d_casual: ['편하게 (친구·가족)', 'Casual (friends, family)', 'くだけた（友達・家族）', '随意（朋友、家人）', '隨意（朋友、家人）'],
    d_same: ['이 문장은 두 말투가 같아요.', 'Both registers are the same for this sentence.', 'この文はどちらも同じです。', '这句话两种语气相同。', '這句話兩種語氣相同。'],
    d_nodl: ['이 기능은 DeepL 번역이 연결되어 있을 때만 쓸 수 있어요.', 'This needs the DeepL connection.', 'この機能はDeepL接続が必要です。', '此功能需要连接DeepL。', '此功能需要連接DeepL。'],
    wk_flu: ['최근 말하기 속도 평균: 원어민의 {n}%', 'Recent speaking pace: {n}% of native', '最近の話す速さ平均：{n}%', '最近平均语速：{n}%', '最近平均語速：{n}%']
  };
  var langs = ['ko', 'en', 'ja', 'zhs', 'zht'];
  for (var k in O) langs.forEach(function (l, i) { if (TM.STR[l]) TM.STR[l][k] = O[k][i]; });
})();

/* --- 모양 --- */
(function () {
  var st = document.createElement('style');
  st.textContent = '.dtabs{display:flex;gap:4px;margin:6px 0}.dtabs button{flex:1;padding:6px 4px;font-size:13px}.dtabs .on{outline:2px solid currentColor}' +
    '.dpills{display:flex;gap:6px;margin:6px 0}.dpills span{padding:2px 8px;border-radius:10px;border:1px solid #aaa;font-size:12px;opacity:.5}.dpills .on{opacity:1;font-weight:700;border-color:currentColor}.dpills .ok{opacity:.8;text-decoration:line-through}' +
    '.dchunks{font-size:20px;line-height:1.6;margin:6px 0}.dchunks .now{background:rgba(255,200,0,.35);border-radius:4px}.dchunks .off{opacity:.35}' +
    '.dflu{margin-top:6px;font-size:14px}.dpitch{width:100%;height:80px;background:rgba(127,127,127,.08);border-radius:6px;margin-top:6px}' +
    '.wk{display:inline-block;margin:3px;padding:4px 10px;border-radius:14px;border:1px solid #c33;font-size:16px}.wk small{opacity:.6;margin-left:4px}' +
    '.cbig{font-size:22px;margin:10px 0}.cbig.tg{font-size:26px}';
  document.head.appendChild(st);
})();

var FORMAL = { de: 1, fr: 1, it: 1, es: 1, pt: 1, ru: 1, ja: 1 };
var D = null; /* 지금 열린 훈련: { id, mode, stage, chunks, k, blob, url } */
var RATES = [0.7, 0.85, 1.0];

function panel(id) { return document.getElementById('pan-' + id); }
function curText(id) { var c = TM.cur(); return c && c.res[id] ? c.res[id].text : ''; }

/* 문장을 순서대로 낱말 조각으로 (공백 언어는 띄어쓰기, 붙여 쓰는 언어는 사전 낱말로) */
function orderedTokens(id, text) {
  if (!TM.NOSPACE[id]) return Promise.resolve(text.match(/\S+\s*/g) || [text]);
  var r = TM.cur().res[id];
  return TM.segAsync(id, r).then(function (ws) {
    var set = {}, maxL = 1;
    ws.forEach(function (x) { var w = String(x.w); set[w] = 1; maxL = Math.max(maxL, w.length); });
    var out = [], i = 0;
    while (i < text.length) {
      var hit = 1;
      for (var n = Math.min(maxL, text.length - i); n > 1; n--) if (set[text.substr(i, n)]) { hit = n; break; }
      var piece = text.substr(i, hit);
      /* 문장부호·공백은 앞 조각에 붙인다 */
      if (out.length && /^[\s.,!?;:。、，！？；：…」』）)ฯ၊။]+$/.test(piece)) out[out.length - 1] += piece;
      else out.push(piece);
      i += hit;
    }
    return out;
  }).catch(function () { return Array.from(text); });
}
/* 조각을 2~5 덩어리로 묶기 (문장부호에서 끊기를 좋아함) */
function makeChunks(toks) {
  var n = toks.length;
  if (n <= 2) return [toks.join('')];
  var C = Math.max(2, Math.min(5, Math.round(n / 2.5))), per = n / C, out = [], cur = '', cnt = 0;
  toks.forEach(function (t, i) {
    cur += t; cnt++;
    var left = n - i - 1, need = C - out.length - 1;
    var punct = /[,，、;；:：]\s*$/.test(t);
    if (need > 0 && left >= need && (cnt >= per || (punct && cnt >= per * 0.6))) { out.push(cur); cur = ''; cnt = 0; }
  });
  if (cur) out.push(cur);
  return out;
}
function buildText() { return D.chunks.slice(D.chunks.length - D.k).join('').trim(); }

/* --- 화면 --- */
function draw() {
  var p = panel(D.id), L = TM.byId(D.id), rtl = L.rtl ? ' dir="rtl"' : '';
  var h = '<b>' + esc(T('b_drill')) + '</b><div class="dtabs">' +
    ['shadow', 'build', 'cmp'].concat(FORMAL[D.id] ? ['reg'] : []).map(function (m) { return '<button class="b-ghost small' + (D.mode === m ? ' on' : '') + '" data-act="dmode" data-m="' + m + '">' + esc(T('d_' + m)) + '</button>'; }).join('') + '</div>';
  if (D.mode === 'shadow') {
    h += '<div class="sub">' + esc(T('d_sh_desc')) + '</div><div class="dpills">' + RATES.map(function (r, i) { return '<span class="' + (i === D.stage ? 'on' : i < D.stage ? 'ok' : '') + '">' + r + '×</span>'; }).join('') + '</div>';
    h += '<div class="tgt serif"' + rtl + '>' + esc(curText(D.id)) + '</div>';
    h += '<button class="b-red" data-act="dgo" style="width:100%">' + esc(T('d_go')) + '</button>';
  } else if (D.mode === 'build') {
    h += '<div class="sub">' + esc(T('d_bu_desc')) + '</div>';
    if (!D.chunks) h += '<div class="sub">…</div>';
    else {
      var N = D.chunks.length;
      h += '<div class="sub">' + esc(T('d_step')) + ' ' + D.k + ' / ' + N + '</div><div class="dchunks serif"' + rtl + '>' +
        D.chunks.map(function (c, i) { return '<span class="' + (i >= N - D.k ? 'now' : 'off') + '">' + esc(c) + '</span>'; }).join('') + '</div>';
      h += '<button class="b-red" data-act="dgo" style="width:100%">' + esc(T('d_go')) + '</button>';
    }
  } else if (D.mode === 'reg') {
    h += '<div class="sub">' + esc(T('d_reg_desc')) + '</div>';
    var fv = D.fv;
    if (fv === undefined) h += '<div class="sub">…</div>';
    else if (!fv) h += '<div class="sub">' + esc(T('d_nodl')) + '</div>';
    else {
      [['more', 'd_formal'], ['less', 'd_casual']].forEach(function (x) {
        h += '<div class="item"><div class="sub">' + esc(T(x[1])) + '</div><div class="tgt serif"' + rtl + '>' + esc(fv[x[0]]) + '</div>' +
          '<div class="row"><button class="b-ink small" data-act="dreg" data-f="' + x[0] + '" data-w="say">' + ICON.spk + ' ' + esc(T('b_listen')) + '</button>' +
          '<button class="b-red small" data-act="dreg" data-f="' + x[0] + '" data-w="follow">' + ICON.mic + ' ' + esc(T('b_follow')) + '</button></div></div>';
      });
      if (fv.more === fv.less) h += '<div class="sub">' + esc(T('d_same')) + '</div>';
    }
  } else {
    h += '<div class="sub">' + esc(T('d_cmp_desc')) + '</div><div class="tgt serif"' + rtl + '>' + esc(curText(D.id)) + '</div>';
    h += '<div class="row"><button class="b-red small grow" data-act="drec">' + esc(T('d_rec')) + '</button></div>';
    if (D.url) {
      h += '<div class="row" style="margin-top:6px"><button class="b-ink small grow" data-act="dplay" data-w="n">' + ICON.spk + ' ' + esc(T('d_native')) + '</button>' +
        '<button class="b-ink small grow" data-act="dplay" data-w="m">' + ICON.spk + ' ' + esc(T('d_me')) + '</button>' +
        '<button class="b-green small grow" data-act="dplay" data-w="b">' + esc(T('d_both')) + '</button></div>';
      if (TONAL[D.id]) h += '<div class="sub" style="margin-top:6px">' + esc(T('d_pitch')) + '</div><svg class="dpitch" id="dpitch" viewBox="0 0 300 80" preserveAspectRatio="none"></svg>';
    }
  }
  h += '<div class="pan" id="dbox" hidden></div>';
  p.innerHTML = h;
  if (D.mode === 'cmp' && D.pts && TONAL[D.id]) drawPitch(D.pts);
}

TM.drill = function (id, b) {
  var p = panel(id);
  if (!p) return;
  if (!p.hidden && p.dataset.k === 'd') { p.hidden = true; TM.stopAll(); return; }
  p.hidden = false; p.dataset.k = 'd';
  if (!D || D.id !== id || D.text !== curText(id)) {
    if (D && D.url) URL.revokeObjectURL(D.url);
    D = { id: id, text: curText(id), mode: 'shadow', stage: 0, chunks: null, k: 1 };
  }
  draw();
};

function prepBuild() {
  if (D.chunks) return draw();
  draw();
  var me = D;
  orderedTokens(D.id, D.text).then(function (toks) {
    if (D !== me) return;
    D.chunks = makeChunks(toks); D.k = 1;
    if (D.mode === 'build') draw();
  });
}

/* 말투: DeepL formality 로 정중한 말 · 편한 말 두 가지를 받아 둔다 */
function prepReg() {
  var c = TM.cur(), r = c.res[D.id], me = D;
  if (r.fv) { D.fv = r.fv; return draw(); }
  D.fv = undefined; draw();
  var a = TM.dl.map[TM.byId(c.src).mm], b = TM.dl.map[TM.byId(D.id).mm];
  if (!a || !b || !TM.dl.can(TM.byId(c.src).mm, TM.byId(D.id).mm)) { D.fv = null; return draw(); }
  function one(f) { return TM.dl.post({ text: c.q, target: b[0], source: a[1], formality: f }).then(function (j) { return j && j.text; }); }
  Promise.all([one('prefer_more'), one('prefer_less')]).then(function (v) {
    if (D !== me) return;
    D.fv = v[0] && v[1] ? { more: v[0], less: v[1] } : null;
    if (D.fv) { r.fv = D.fv; TM.save(); }
    if (D.mode === 'reg') draw();
  });
}

/* 말하기 속도: 원어민 1.0배속 길이 ÷ 내가 말한 길이 */
function fluency(nativeMs, rateUsed, myMs) {
  if (!nativeMs || nativeMs < 300 || !myMs || myMs < 300) return 0;
  var pct = Math.round(100 * (nativeMs * rateUsed) / myMs);
  pct = Math.max(10, Math.min(150, pct));
  var F = S.prac.flu = S.prac.flu || {}, a = F[D.id] = F[D.id] || [];
  a.push(pct); if (a.length > 30) a.shift();
  return pct;
}
function fluHTML(pct) {
  if (!pct) return '';
  return '<div class="dflu">⏱ ' + esc(T('d_flu', { n: pct })) + (pct < 60 ? ' · ' + esc(T('d_flu_slow')) : '') + '</div>';
}

function go() {
  var id = D.id, L = TM.byId(id), box = document.getElementById('dbox');
  var text = D.mode === 'build' ? buildText() : D.text, r = D.mode === 'build' ? 0.85 : RATES[D.stage], me = D;
  box.hidden = false;
  box.innerHTML = '<div class="listening">' + ICON.spk + '</div><div class="tgt serif">' + esc(text) + '</div>';
  TM.speakP(text, L, r).then(function (ms) {
    if (ms < 0 || D !== me) return;
    TM.runFollow(id, text, box, 'data-act="dgo"', '', function (sc, info) {
      var pct = fluency(ms, r, info && info.ms), note = '';
      if (D.mode === 'shadow') {
        if (sc >= 75 && D.stage < RATES.length - 1) { D.stage++; note = T('d_up') + ' → ' + RATES[D.stage] + '×'; }
        else if (sc >= 75) note = T('d_done');
      } else if (D.mode === 'build') {
        if (sc >= 70 && D.k < D.chunks.length) { D.k++; note = T('d_next'); }
        else if (sc >= 70) note = T('d_done');
      }
      TM.save();
      var keep = box.innerHTML;
      draw();
      var nb = document.getElementById('dbox');
      nb.hidden = false;
      nb.innerHTML = (note ? '<div class="sub" style="font-weight:700">✓ ' + esc(note) + '</div>' : '') + keep + fluHTML(pct);
    });
  });
}

/* --- 녹음 비교 --- */
var TONAL = { zh: 1, zhtw: 1, yue: 1, vi: 1, th: 1, my: 1 };
function rec() {
  var box = document.getElementById('dbox'), me = D;
  box.hidden = false;
  box.innerHTML = '<div class="listening">' + ICON.mic + ' ' + esc(T('d_recing')) + '</div><button class="b-red small" data-act="nfstop">' + esc(T('s_stop')) + '</button>';
  TM.stopAll();
  TM.record(10000).then(function (blob) {
    if (D !== me) return;
    if (D.url) URL.revokeObjectURL(D.url);
    D.blob = blob; D.url = URL.createObjectURL(blob); D.pts = null;
    draw();
    if (TONAL[D.id]) pitchOf(blob).then(function (pts) { if (D === me) { D.pts = pts; drawPitch(pts); } }).catch(function () {});
  }).catch(function (e) {
    box.innerHTML = '<div class="sub">' + esc(e === 'unsupported' ? T('d_nomic') : e === 'not-allowed' ? T('r_denied') : T('r_nospeech')) + '</div>';
  });
}
function playMine() {
  return new Promise(function (res) {
    var a = new Audio(D.url);
    a.onended = function () { res(); }; a.onerror = function () { res(); };
    var p = a.play(); if (p && p.catch) p.catch(function () { res(); });
  });
}
function play(w) {
  var L = TM.byId(D.id);
  if (w === 'n') return TM.speakP(D.text, L, 1);
  TM.stopAll();
  if (w === 'm') return playMine();
  TM.speakP(D.text, L, 1).then(function (ms) { if (ms >= 0) setTimeout(playMine, 400); });
}
/* 음높이: 12kHz로 줄인 뒤 40ms 창마다 자기상관으로 기본 주파수 찾기 */
function pitchOf(blob) {
  var C = window.AudioContext || window.webkitAudioContext;
  if (!C || !blob.arrayBuffer) return Promise.reject();
  var c = new C();
  return blob.arrayBuffer().then(function (buf) {
    return new Promise(function (res, rej) { c.decodeAudioData(buf, res, rej); });
  }).then(function (ab) {
    try { c.close(); } catch (e) {}
    var raw = ab.getChannelData(0), k = Math.max(1, Math.round(ab.sampleRate / 12000)), sr = ab.sampleRate / k;
    var d = new Float32Array(Math.floor(raw.length / k));
    for (var i = 0; i < d.length; i++) d[i] = raw[i * k];
    var win = Math.round(sr * 0.04), hop = Math.round(sr * 0.02), lo = Math.floor(sr / 400), hi = Math.floor(sr / 70), pts = [], peak = 0;
    for (i = 0; i < d.length; i++) peak = Math.max(peak, Math.abs(d[i]));
    for (var s = 0; s + win + hi < d.length; s += hop) {
      var e0 = 0;
      for (i = 0; i < win; i++) e0 += d[s + i] * d[s + i];
      if (Math.sqrt(e0 / win) < peak * 0.08) { pts.push(null); continue; }
      var best = 0, bl = 0, sums = [];
      for (var lag = lo; lag <= hi; lag++) {
        var sum = 0;
        for (var j = 0; j < win; j += 2) sum += d[s + j] * d[s + j + lag];
        sums[lag] = sum;
        if (sum > best) best = sum;
      }
      /* 한 옥타브 낮게 잡는 실수를 막으려고, 최고값에 가까운 첫 봉우리를 고른다 */
      for (lag = lo + 1; lag < hi; lag++) if (sums[lag] >= best * 0.85 && sums[lag] >= sums[lag - 1] && sums[lag] >= sums[lag + 1]) { bl = lag; break; }
      pts.push(best > e0 * 0.15 && bl ? sr / bl : null);
    }
    return pts;
  });
}
function drawPitch(pts) {
  var svg = document.getElementById('dpitch');
  if (!svg || !pts) return;
  var v = pts.filter(function (x) { return x; }).sort(function (a, b) { return a - b; });
  if (v.length < 3) { svg.innerHTML = ''; return; }
  var med = v[v.length >> 1], N = pts.length, segs = [], cur = [];
  pts.forEach(function (f, i) {
    if (!f) { if (cur.length) segs.push(cur); cur = []; return; }
    var st = 12 * Math.log2(f / med); st = Math.max(-8, Math.min(8, st));
    cur.push((i / (N - 1) * 300).toFixed(1) + ',' + (40 - st * 4.5).toFixed(1));
  });
  if (cur.length) segs.push(cur);
  svg.innerHTML = '<line x1="0" y1="40" x2="300" y2="40" stroke="currentColor" stroke-opacity=".15"/>' +
    segs.map(function (s) { return s.length > 1 ? '<polyline fill="none" stroke="#c0392b" stroke-width="2.5" stroke-linecap="round" points="' + s.join(' ') + '"/>' : ''; }).join('');
}

/* --- 듣기만 하기 (출퇴근) --- */
var CM = null;
function cwait(ms, me) { return new Promise(function (res) { setTimeout(function () { res(CM === me); }, ms); }); }
function commute() {
  var lang = document.getElementById('rlang').value, box = document.getElementById('rcard');
  var deck = S.notes.filter(function (n) { return n.lang === lang && n.lang !== 'nan' && n.kind !== 'grammar' && n.mean; });
  if (!deck.length) { box.innerHTML = '<div class="sub" style="padding:12px 0">' + esc(T('c_none')) + '</div>'; return; }
  var now = Date.now();
  deck.sort(function (a, b) { return ((a.due || 0) > now) - ((b.due || 0) > now) || ((a.best || 0) - (b.best || 0)) || (Math.random() - 0.5); });
  deck = deck.slice(0, 30);
  var me = CM = { i: 0 }, L = TM.byId(lang), UL = TM.byId(TM.ui()) || TM.byId('ko');
  function show(stage) {
    var n = deck[me.i];
    box.innerHTML = '<div class="sub" style="margin-top:10px">' + esc(T('c_title')) + ' · ' + (me.i + 1) + ' / ' + deck.length + '</div>' +
      '<div class="flash"><div class="cbig serif">' + esc(n.mean) + '</div>' + (stage === 1 ? '<div class="sub">' + esc(T('c_say')) + '</div>' : '') +
      (stage >= 2 ? '<div class="cbig tg serif"' + (L.rtl ? ' dir="rtl"' : '') + '>' + esc(n.say || n.text.split(' / ')[0]) + '</div>' + (n.pron ? '<div class="sub">' + esc(n.pron) + '</div>' : '') : '') + '</div>' +
      '<div class="sub">' + esc(T('c_desc')) + '</div><button class="b-ghost" data-act="cstop" style="width:100%;margin-top:6px">' + esc(T('c_stop')) + '</button>';
  }
  function step() {
    if (CM !== me) return;
    if (me.i >= deck.length) { CM = null; box.innerHTML = '<div class="flash"><div class="big serif">' + esc(T('c_end')) + '</div></div>'; return; }
    var n = deck[me.i], t = n.say || n.text.split(' / ')[0], gap = 1500 + Math.min(4000, Array.from(t).length * 150);
    show(0);
    TM.speakP(n.mean, UL, 1).then(function (ms) {
      if (ms < 0 || CM !== me) return false;
      show(1); return cwait(gap, me);
    }).then(function (ok) {
      if (!ok) return false;
      show(2); return TM.speakP(t, L, 0.85);
    }).then(function (ms) {
      if (ms === false || ms < 0) return false;
      return cwait(700, me);
    }).then(function (ok) {
      if (!ok) return false;
      return TM.speakP(t, L, 1);
    }).then(function (ms) {
      if (ms === false || ms < 0) return false;
      return cwait(1500, me);
    }).then(function (ok) {
      if (!ok) return;
      me.i++; step();
    });
  }
  step();
}

/* --- 자주 틀리는 소리 --- */
function weak() {
  var lang = document.getElementById('rlang').value, box = document.getElementById('rcard');
  var all = (S.prac.miss || {}), F = (S.prac.flu || {});
  var ids = lang ? [lang] : Object.keys(all);
  var h = '<div class="sub" style="margin-top:10px">' + esc(T('wk_desc')) + '</div>', any = false;
  ids.forEach(function (id) {
    var m = all[id] || {}, L = TM.byId(id);
    if (!L) return;
    var list = Object.keys(m).filter(function (k) { return m[k][0] >= 2; })
      .sort(function (a, b) { return (m[b][0] / m[b][1]) - (m[a][0] / m[a][1]) || m[b][0] - m[a][0]; }).slice(0, 15);
    var fl = F[id] || [], avg = fl.length ? Math.round(fl.slice(-10).reduce(function (s, x) { return s + x; }, 0) / Math.min(10, fl.length)) : 0;
    if (!list.length && !avg) return;
    any = true;
    h += '<div style="margin-top:8px"><b>' + esc(TM.LN(L)) + '</b>';
    if (avg) h += '<div class="dflu">⏱ ' + esc(T('wk_flu', { n: avg })) + '</div>';
    h += '<div>' + list.map(function (k) { return '<button class="wk b-ghost" data-act="wksay" data-l="' + id + '" data-w="' + esc(k) + '">' + esc(k) + '<small>' + m[k][0] + '/' + m[k][1] + '</small></button>'; }).join('') + '</div></div>';
  });
  box.innerHTML = any ? h : '<div class="sub" style="padding:12px 0">' + esc(T('wk_none')) + '</div>';
}

/* --- 버튼 연결 --- */
TM.acts = TM.acts || {};
TM.acts.dmode = function (b) { TM.stopAll(); D.mode = b.dataset.m; if (D.mode === 'build') prepBuild(); else if (D.mode === 'reg') prepReg(); else draw(); };
TM.acts.dreg = function (b) {
  if (!D || !D.fv) return;
  var t = D.fv[b.dataset.f], box = document.getElementById('dbox');
  if (b.dataset.w === 'say') return TM.speakP(t, TM.byId(D.id));
  TM.runFollow(D.id, t, box, 'data-act="dreg" data-f="' + b.dataset.f + '" data-w="follow"', '');
};
TM.acts.dgo = function () { if (D) go(); };
TM.acts.drec = function () { if (D) rec(); };
TM.acts.dplay = function (b) { if (D && D.url) play(b.dataset.w); };
TM.acts.commute = function () { TM.stopAll(); commute(); };
TM.acts.cstop = function () { CM = null; TM.stopAll(); document.getElementById('rcard').innerHTML = ''; };
TM.acts.weak = function () { CM = null; TM.stopAll(); weak(); };
TM.acts.wksay = function (b) { TM.speakP(b.dataset.w, TM.byId(b.dataset.l), 0.8); };
TM._drill = { orderedTokens: orderedTokens, makeChunks: makeChunks, pitchOf: pitchOf };
};
