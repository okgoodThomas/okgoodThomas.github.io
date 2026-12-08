(window.TM_DEFS = window.TM_DEFS || {})['rom'] = function (TM) {
/* ===== 규칙 로마자 (사전에 없는 낱말용 대체 발음) =====
   위키낱말사전에서 IPA를 못 찾은 태국어 · 미얀마어 · 아랍어 낱말을 글자 규칙으로 로마자로 바꾼다.
   사전 발음만큼 정확하지 않으므로 화면에서는 ⟨ ⟩ 안에 넣어 구분한다. */

/* --- 태국어 (RTGS 비슷하게) --- */
var TH_C = { 'ก': ['k', 'k'], 'ข': ['kh', 'k'], 'ฃ': ['kh', 'k'], 'ค': ['kh', 'k'], 'ฅ': ['kh', 'k'], 'ฆ': ['kh', 'k'], 'ง': ['ng', 'ng'], 'จ': ['ch', 't'], 'ฉ': ['ch', 't'], 'ช': ['ch', 't'], 'ซ': ['s', 't'], 'ฌ': ['ch', 't'], 'ญ': ['y', 'n'], 'ฎ': ['d', 't'], 'ฏ': ['t', 't'], 'ฐ': ['th', 't'], 'ฑ': ['th', 't'], 'ฒ': ['th', 't'], 'ณ': ['n', 'n'], 'ด': ['d', 't'], 'ต': ['t', 't'], 'ถ': ['th', 't'], 'ท': ['th', 't'], 'ธ': ['th', 't'], 'น': ['n', 'n'], 'บ': ['b', 'p'], 'ป': ['p', 'p'], 'ผ': ['ph', 'p'], 'ฝ': ['f', 'p'], 'พ': ['ph', 'p'], 'ฟ': ['f', 'p'], 'ภ': ['ph', 'p'], 'ม': ['m', 'm'], 'ย': ['y', 'i'], 'ร': ['r', 'n'], 'ล': ['l', 'n'], 'ว': ['w', 'o'], 'ศ': ['s', 't'], 'ษ': ['s', 't'], 'ส': ['s', 't'], 'ห': ['h', ''], 'ฬ': ['l', 'n'], 'อ': ['', ''], 'ฮ': ['h', ''] };
var TH_LEAD = /[เแโใไ]/, TH_TONE = /[่้๊๋]/g;
var TH_AFTER = { 'ะ': 'a', 'ั': 'a', 'า': 'a', 'ำ': 'am', 'ิ': 'i', 'ี': 'i', 'ึ': 'ue', 'ื': 'ue', 'ุ': 'u', 'ู': 'u', 'ๅ': '' };
function thRom(w) {
  var s = Array.from(String(w).replace(TH_TONE, '')), out = '', i = 0;
  function isC(c) { return !!TH_C[c]; }
  while (i < s.length) {
    var c = s[i], lead = '', v = '', ini = '', fin = '';
    if (TH_LEAD.test(c)) { lead = c; i++; c = s[i]; }
    if (!isC(c)) { out += TH_AFTER[c] != null ? TH_AFTER[c] : (c || ''); i++; continue; }
    /* 첫소리 (+ 겹자음 ร ล ว, 또는 묵음 ห/อ + 자음) */
    ini = TH_C[c][0]; i++;
    if ((c === 'ห' || c === 'อ') && isC(s[i]) && /[งญนมยรลว]/.test(s[i])) { ini = TH_C[s[i]][0]; i++; }
    else if (/[รลว]/.test(s[i] || '') && isC(s[i]) && s[i + 1] && !isC(s[i + 1]) && s[i + 1] !== '์' && /[กขคตปผพบด]/.test(c)) { ini += TH_C[s[i]][0]; i++; }
    /* 홀소리 */
    var n = s[i], n2 = s[i + 1];
    if (n === '็') { i++; n = s[i]; n2 = s[i + 1]; v = lead === 'เ' ? 'e' : lead === 'แ' ? 'ae' : 'o'; lead = ''; }
    if (lead === 'เ') {
      if (n === 'า' && n2 === 'ะ') { v = 'o'; i += 2; }
      else if (n === 'า') { v = 'ao'; i++; }
      else if (n === 'ี' && n2 === 'ย') { v = 'ia'; i += 2; if (s[i] === 'ะ') i++; }
      else if (n === 'ื' && n2 === 'อ') { v = 'uea'; i += 2; if (s[i] === 'ะ') i++; }
      else if (n === 'อ') { v = 'oe'; i++; if (s[i] === 'ะ') i++; }
      else if (n === 'ิ') { v = 'oe'; i++; }
      else if (n === 'ะ') { v = 'e'; i++; }
      else v = v || 'e';
    } else if (lead === 'แ') { v = 'ae'; if (n === 'ะ') i++; }
    else if (lead === 'โ') { v = 'o'; if (n === 'ะ') i++; }
    else if (lead === 'ใ' || lead === 'ไ') { v = 'ai'; if (s[i] === 'ย' && !(s[i + 1] && TH_AFTER[s[i + 1]] != null)) i++; }
    else if (!v) {
      if (n === 'ั' && n2 === 'ว') { v = 'ua'; i += 2; }
      else if (n === 'ื' && n2 === 'อ') { v = 'ue'; i += 2; }
      else if (TH_AFTER[n] != null) { v = TH_AFTER[n]; i++; if (s[i] === 'ะ') i++; }
      else if (n === 'อ' && !(s[i + 1] && TH_AFTER[s[i + 1]] != null)) { v = 'o'; i++; }
      else if (n === 'ว' && isC(n2) && !(s[i + 2] && TH_AFTER[s[i + 2]] != null)) { v = 'ua'; i++; }
      else if (n === 'ร' && n2 === 'ร') { v = 'an'; i += 2; }
    }
    if (n === 'ำ' && v === 'am') { /* 이미 처리 */ }
    /* 끝소리: 다음 자음 뒤에 홀소리 기호가 오지 않으면 받침 */
    var f = s[i], after = s[i + 1];
    if (isC(f) && v !== 'ai' && v !== 'ao' && v !== 'am' && !(after && (TH_AFTER[after] != null || after === 'ั' || after === '็')) && !(after === 'ว' && s[i + 2] === 'ั')) {
      if (after === '์') { i += 2; }
      else { fin = TH_C[f][1]; i++; if (s[i] === '์') i++; }
    }
    if (!v) v = fin ? 'o' : 'a';
    if (s[i] === '์') i++;
    out += ini + v + fin;
    if (i < s.length && out) out += '-';
  }
  return out.replace(/-+$/, '');
}

/* --- 미얀마어 (MLCTS 비슷하게) --- */
var MY_C = { 'က': 'k', 'ခ': 'hk', 'ဂ': 'g', 'ဃ': 'gh', 'င': 'ng', 'စ': 's', 'ဆ': 'hs', 'ဇ': 'z', 'ဈ': 'zh', 'ည': 'ny', 'ဉ': 'ny', 'ဋ': 't', 'ဌ': 'ht', 'ဍ': 'd', 'ဎ': 'dh', 'ဏ': 'n', 'တ': 't', 'ထ': 'ht', 'ဒ': 'd', 'ဓ': 'dh', 'န': 'n', 'ပ': 'p', 'ဖ': 'hp', 'ဗ': 'b', 'ဘ': 'bh', 'မ': 'm', 'ယ': 'y', 'ရ': 'r', 'လ': 'l', 'ဝ': 'w', 'သ': 'th', 'ဟ': 'h', 'ဠ': 'l', 'အ': '' };
var MY_IV = { 'ဣ': 'i', 'ဤ': 'i', 'ဥ': 'u', 'ဦ': 'u', 'ဧ': 'e', 'ဩ': 'au', 'ဪ': 'au', 'ဿ': 'ss' };
function myRom(w) {
  var s = Array.from(String(w)), out = [], i = 0;
  while (i < s.length) {
    var c = s[i];
    if (MY_IV[c]) { out.push(MY_IV[c]); i++; continue; }
    if (MY_C[c] == null) { i++; continue; }
    var ini = MY_C[c], med = '', h = '', v = '', fin = '';
    i++;
    while (/[ျြွှ]/.test(s[i] || '')) { var m = s[i]; if (m === 'ျ') med += 'y'; else if (m === 'ြ') med += 'r'; else if (m === 'ွ') med += 'w'; else h = 'h'; i++; }
    var vs = '';
    while (/[ါာိီုူေဲံ့း]/.test(s[i] || '')) { vs += s[i]; i++; }
    if (/ေ/.test(vs) && /[ါာ]/.test(vs)) v = 'au';
    else if (/ိ/.test(vs) && /ု/.test(vs)) v = 'ui';
    else if (/ေ/.test(vs)) v = 'e';
    else if (/ဲ/.test(vs)) v = 'ai';
    else if (/[ါာ]/.test(vs)) v = 'a';
    else if (/[ိီ]/.test(vs)) v = 'i';
    else if (/[ုူ]/.test(vs)) v = 'u';
    /* 받침: 자음 + ် (또는 ္ 로 쌓인 자음) */
    if (MY_C[s[i]] != null && (s[i + 1] === '်' || s[i + 1] === '္')) {
      fin = MY_C[s[i]] || ''; fin = { hk: 'k', g: 'k', hs: 't', z: 't', ht: 't', d: 't', hp: 'p', b: 'p', ny: 'nyi' }[fin] || fin;
      i += 2;
      if (!v) v = 'a';
      while (/[ါာိီုူေဲံ့း]/.test(s[i] || '')) i++;
    }
    if (/ံ/.test(vs)) fin = fin || 'm';
    if (!v) v = 'a';
    out.push(h + ini + med + v + fin);
  }
  return out.join(' ');
}

/* --- 아랍어 (모음 부호가 없으면 a 를 넣어 읽기 쉽게) --- */
var AR_C = { 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'ḥ', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 'ṣ', 'ض': 'ḍ', 'ط': 'ṭ', 'ظ': 'ẓ', 'ع': 'ʿ', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'ء': 'ʾ', 'ؤ': 'ʾ', 'ئ': 'ʾ', 'ة': 'a', 'پ': 'p', 'چ': 'ch', 'گ': 'g', 'ڤ': 'v' };
var AR_H = { 'َ': 'a', 'ُ': 'u', 'ِ': 'i', 'ً': 'an', 'ٌ': 'un', 'ٍ': 'in', 'ْ': '' };
function arRom(w) {
  var s = Array.from(String(w)), out = '', i = 0, voc = /[ًٌٍَُِّْ]/.test(w);
  if (/^ال/.test(w) && s.length > 3) { out = 'al-'; i = 2; }
  for (; i < s.length; i++) {
    var c = s[i], n = s[i + 1];
    if (c === 'أ' || c === 'إ' || c === 'آ') { out += c === 'إ' ? 'i' : c === 'آ' ? 'ā' : 'a'; continue; }
    if (c === 'ا' || c === 'ى') { out += i === 0 ? 'a' : 'ā'; continue; }
    if (c === 'و' || c === 'ي') {
      var cons = c === 'و' ? 'w' : 'y', vow = c === 'و' ? 'ū' : 'ī';
      var prevC = i > 0 && (AR_C[s[i - 1]] || s[i - 1] === 'ّ');
      out += i === 0 || !prevC || AR_H[n] != null ? cons : vow;
      continue;
    }
    if (AR_H[c] != null) { out += AR_H[c]; continue; }
    if (c === 'ّ') { var last = out.slice(-1); if (last) out += last; continue; }
    if (AR_C[c] == null) { out += c; continue; }
    out += AR_C[c];
    /* 부호 없는 글: 자음 둘이 이어지면 사이에 a */
    if (!voc && n && AR_C[n] != null && i + 2 < s.length) out += 'a';
  }
  return out;
}

TM.romWord = function (w, id) {
  try {
    if (id === 'th') return thRom(w);
    if (id === 'my') return myRom(w);
    if (id === 'ar') return arRom(w);
  } catch (e) {}
  return w;
};
};
