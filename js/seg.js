(window.TM_DEFS = window.TM_DEFS || {})['seg'] = function (TM) {
/* ===== 태국어 · 미얀마어 · 베트남어 단어 나누기 (위키낱말사전 사전 기반) =====
   휴대폰 브라우저에 그 언어 사전이 없을 때 쓴다.
   후보 낱말을 50개씩 묶어 위키낱말사전에 있는지 묻고, '사전에 있는 낱말로 가장 적게' 자르는 방법(동적 계획법)을 고른다. */
var WK = {};
try { WK = JSON.parse(localStorage.getItem('wk_seg') || '{}'); } catch (e) { WK = {}; }
var wkT = null;
function wkSave() {
  clearTimeout(wkT);
  wkT = setTimeout(function () {
    try { var k = Object.keys(WK); if (k.length > 6000) k.slice(0, k.length - 6000).forEach(function (x) { delete WK[x]; }); localStorage.setItem('wk_seg', JSON.stringify(WK)); } catch (e) {}
  }, 800);
}
function exists(titles) {
  var ask = titles.filter(function (t) { return !Object.prototype.hasOwnProperty.call(WK, t); });
  var groups = [];
  for (var i = 0; i < ask.length; i += 50) groups.push(ask.slice(i, i + 50));
  return Promise.all(groups.map(function (g) {
    var url = 'https://en.wiktionary.org/w/api.php?action=query&format=json&formatversion=2&origin=*&titles=' + encodeURIComponent(g.join('|'));
    return fetch(url).then(function (r) { return r.json(); }).then(function (j) {
      var norm = {};
      ((j.query && j.query.normalized) || []).forEach(function (n) { norm[n.to] = n.from; });
      ((j.query && j.query.pages) || []).forEach(function (p) {
        var t = norm[p.title] || p.title;
        WK[t] = p.missing || p.invalid ? 0 : 1;
      });
      g.forEach(function (t) { if (!(t in WK)) WK[t] = 0; });
    }).catch(function () {});
  })).then(function () { wkSave(); return function (t) { return WK[t] === 1; }; });
}
/* 글자 묶음: 기본 글자 + 뒤에 붙는 모음·성조 기호 (태국어·미얀마어) */
var MARK = /[ัิ-ฺ็-๎ါ-ှၖ-ၙၞ-ၠၢ-ၤၧ-ၭၱ-ၴႂ-ႍႏႚ-ႝ]/;
function clusters(s) {
  var out = [], ch = Array.from(s);
  for (var i = 0; i < ch.length; i++) {
    var c = ch[i];
    if (out.length && (MARK.test(c) || out[out.length - 1].slice(-1) === '္')) out[out.length - 1] += c;
    else out.push(c);
  }
  return out;
}
/* units: 잘게 나눈 조각들, join: 조각을 이을 때 쓰는 글자, maxN: 한 낱말에 들어갈 최대 조각 수 */
function best(units, join, maxN, low) {
  var cands = {};
  for (var i = 0; i < units.length; i++) for (var n = 2; n <= maxN && i + n <= units.length; n++) { var c0 = units.slice(i, i + n).join(join); cands[c0] = 1; if (low) cands[c0.toLowerCase()] = 1; }
  return exists(Object.keys(cands)).then(function (has) {
    var N = units.length, cost = [0], prev = [0];
    for (var e = 1; e <= N; e++) {
      cost[e] = Infinity;
      for (var s = Math.max(0, e - maxN); s < e; s++) {
        var w = units.slice(s, e).join(join), n2 = e - s;
        var c = n2 === 1 ? 1.6 : ((has(w) || (low && has(w.toLowerCase()))) ? 1 : Infinity);
        if (cost[s] + c < cost[e]) { cost[e] = cost[s] + c; prev[e] = s; }
      }
    }
    var out = [], e2 = N;
    while (e2 > 0) { out.unshift(units.slice(prev[e2], e2).join(join)); e2 = prev[e2]; }
    return out;
  });
}
var PUNCT = /^[\s.,!?;:"'“”‘’()«»。、，！？；：…\-–—ฯๆ๚๛၊။]+$/;
TM.wikiSeg = function (text, id) {
  if (id === 'vi') {
    var parts = String(text).split(/[\s.,!?;:"“”()…]+/).filter(Boolean);
    return best(parts, ' ', 4, true);
  }
  var chunks = String(text).split(/([\s.,!?;:"“”()…ฯๆ๚๛၊။]+)/).filter(function (x) { return x && !PUNCT.test(x); });
  return Promise.all(chunks.map(function (c) { return best(clusters(c), '', id === 'my' ? 6 : 10); })).then(function (arr) {
    return [].concat.apply([], arr);
  });
};
};
