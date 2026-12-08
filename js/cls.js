(window.TM_DEFS = window.TM_DEFS || {})['cls'] = function (TM) {
var isKo = TM.isKo, ui = TM.ui, T = TM.T;
/* ===== 양사·조수사·분류사 사전 =====
   값: [한국어 단위(여러 개는 |), 한자어 수사 사용(1), 한국어 설명, 영어 설명] */
var CLS = {
  zh: {
    '個': ['개|명', 0, '사람·물건 (가장 흔한 양사)', 'people, things (most common)'], '个': ['개|명', 0, '사람·물건 (가장 흔한 양사)', 'people, things (most common)'],
    '位': ['분', 0, '사람 (높임)', 'people (polite)'], '本': ['권', 0, '책', 'books'],
    '隻': ['마리|짝', 0, '동물·짝의 한쪽', 'animals, one of a pair'], '只': ['마리|짝', 0, '동물·짝의 한쪽', 'animals, one of a pair'],
    '條': ['개|마리', 0, '가늘고 긴 것·물고기·길', 'long thin things, fish, roads'], '条': ['개|마리', 0, '가늘고 긴 것·물고기·길', 'long thin things, fish, roads'],
    '張': ['장', 0, '종이·탁자 같은 평평한 것', 'flat things (paper, tables)'], '张': ['장', 0, '종이·탁자 같은 평평한 것', 'flat things (paper, tables)'],
    '件': ['벌|건', 0, '옷·일', 'clothes, matters'], '杯': ['잔', 0, '잔에 담긴 음료', 'cups of drinks'], '瓶': ['병', 0, '병', 'bottles'],
    '碗': ['그릇', 0, '그릇', 'bowls'], '次': ['번', 0, '횟수', 'times'], '遍': ['번', 0, '처음부터 끝까지 한 번', 'times (start to finish)'],
    '輛': ['대', 0, '차량', 'vehicles'], '辆': ['대', 0, '차량', 'vehicles'], '台': ['대', 0, '기계·차량', 'machines, vehicles'], '臺': ['대', 0, '기계·차량', 'machines, vehicles'],
    '架': ['대', 0, '비행기·피아노', 'planes, pianos'], '家': ['곳', 0, '가게·회사', 'shops, companies'], '所': ['곳', 0, '학교·병원', 'schools, hospitals'],
    '間': ['칸|곳', 0, '방·건물', 'rooms, buildings'], '间': ['칸|곳', 0, '방·건물', 'rooms, buildings'],
    '雙': ['켤레|쌍', 0, '짝을 이루는 것', 'pairs'], '双': ['켤레|쌍', 0, '짝을 이루는 것', 'pairs'],
    '塊': ['조각|위안', 0, '덩어리·돈', 'pieces, yuan'], '块': ['조각|위안', 0, '덩어리·돈', 'pieces, yuan'], '片': ['조각|장', 0, '얇은 조각', 'slices'],
    '支': ['자루', 0, '펜·가늘고 긴 것', 'pens, sticks'], '枝': ['자루|가지', 0, '펜·나뭇가지', 'pens, branches'], '把': ['자루|개', 0, '손잡이가 있는 것', 'things with handles'],
    '頓': ['끼', 0, '식사', 'meals'], '顿': ['끼', 0, '식사', 'meals'], '種': ['가지', 0, '종류', 'kinds'], '种': ['가지', 0, '종류', 'kinds'],
    '樣': ['가지', 0, '종류', 'kinds'], '样': ['가지', 0, '종류', 'kinds'], '歲': ['살', 0, '나이', 'years of age'], '岁': ['살', 0, '나이', 'years of age'],
    '年': ['년', 1, '해', 'years'], '天': ['일', 1, '날', 'days'], '點': ['시', 0, '시각', "o'clock"], '点': ['시', 0, '시각', "o'clock"],
    '句': ['마디', 0, '말·문장', 'sentences'], '首': ['곡|수', 0, '노래·시', 'songs, poems'], '部': ['편|대', 0, '영화·기계', 'films, machines'],
    '份': ['인분|부', 0, '몫·서류', 'portions, copies'], '套': ['벌|세트', 0, '한 벌·세트', 'sets'], '頁': ['쪽', 1, '페이지', 'pages'], '页': ['쪽', 1, '페이지', 'pages'],
    '座': ['채|개', 0, '건물·산·다리', 'buildings, mountains'], '棵': ['그루', 0, '나무', 'trees'], '朵': ['송이', 0, '꽃·구름', 'flowers, clouds'],
    '匹': ['필|마리', 0, '말·천', 'horses, cloth'], '頭': ['마리', 0, '소·돼지 같은 큰 동물', 'large animals'], '头': ['마리', 0, '소·돼지 같은 큰 동물', 'large animals'],
    '口': ['식구|입', 0, '식구·한 입', 'family members, mouthfuls'], '道': ['개|가지', 0, '요리·문제', 'dishes, questions'],
    '場': ['번|경기', 0, '경기·공연·비', 'games, shows'], '场': ['번|경기', 0, '경기·공연·비', 'games, shows'], '層': ['층', 1, '층', 'floors'], '层': ['층', 1, '층', 'floors'],
    '封': ['통', 0, '편지', 'letters'], '顆': ['알|개', 0, '작고 둥근 것', 'small round things'], '颗': ['알|개', 0, '작고 둥근 것', 'small round things'], '粒': ['알', 0, '낟알', 'grains'],
    '尾': ['마리', 0, '물고기 (대만어)', 'fish (Taiwanese)'], '領': ['벌', 0, '옷 (대만어)', 'clothes (Taiwanese)'], '蕊': ['송이', 0, '꽃 (대만어)', 'flowers (Taiwanese)']
  },
  ja: {
    'つ': ['개', 0, '물건 (고유어 수사, 10까지)', 'things (native numbers, up to 10)'], '個': ['개', 0, '작은 물건', 'small things'], '人': ['명', 0, '사람', 'people'], '名': ['명', 0, '사람 (격식)', 'people (formal)'],
    '枚': ['장', 0, '종이·셔츠 같은 얇은 것', 'thin flat things'], '本': ['자루|병|개', 0, '연필·병 같은 가늘고 긴 것', 'long thin things'],
    '匹': ['마리', 0, '작은 동물', 'small animals'], '頭': ['마리', 0, '큰 동물', 'large animals'], '羽': ['마리', 0, '새·토끼', 'birds, rabbits'],
    '冊': ['권', 0, '책', 'books'], '台': ['대', 0, '기계·차', 'machines, cars'], '回': ['번', 0, '횟수', 'times'], '杯': ['잔', 0, '잔·그릇', 'cups, bowls'],
    '足': ['켤레', 0, '신발·양말', 'pairs of shoes'], '着': ['벌', 0, '옷', 'clothes'], '軒': ['채', 0, '집', 'houses'], '階': ['층', 1, '층', 'floors'],
    '歳': ['살', 0, '나이', 'years of age'], '才': ['살', 0, '나이', 'years of age'], '件': ['건', 1, '일·사건', 'matters'], '通': ['통', 0, '편지·메일', 'letters'],
    '粒': ['알', 0, '낟알', 'grains'], '時': ['시', 0, '시각', "o'clock"], '分': ['분', 1, '분', 'minutes'], '日': ['일', 1, '날', 'days'], '年': ['년', 1, '해', 'years']
  },
  th: {
    'คน': ['명', 0, '사람', 'people'], 'ตัว': ['마리|벌|개', 0, '동물·옷·탁자', 'animals, clothes, furniture'], 'อัน': ['개', 0, '작은 물건', 'small things'],
    'เล่ม': ['권|자루', 0, '책·칼', 'books, knives'], 'คัน': ['대|개', 0, '차량·우산', 'vehicles, umbrellas'], 'ใบ': ['장|개', 0, '잎·종이·그릇', 'leaves, papers, containers'],
    'แก้ว': ['잔', 0, '잔', 'glasses'], 'ขวด': ['병', 0, '병', 'bottles'], 'จาน': ['접시', 0, '접시', 'plates'], 'ชาม': ['그릇', 0, '그릇', 'bowls'],
    'หลัง': ['채', 0, '집', 'houses'], 'ลูก': ['개', 0, '과일·공', 'fruits, balls'], 'ครั้ง': ['번', 0, '횟수', 'times'], 'ชิ้น': ['조각', 0, '조각', 'pieces'],
    'เครื่อง': ['대', 0, '기계', 'machines'], 'ดอก': ['송이', 0, '꽃', 'flowers'], 'ต้น': ['그루', 0, '나무', 'trees'], 'คู่': ['쌍|켤레', 0, '짝', 'pairs'],
    'ห้อง': ['칸', 0, '방', 'rooms'], 'แผ่น': ['장', 0, '얇은 것', 'sheets'], 'ท่าน': ['분', 0, '사람 (높임)', 'people (polite)']
  },
  vi: {
    'cái': ['개', 0, '물건', 'objects'], 'con': ['마리', 0, '동물', 'animals'], 'chiếc': ['대|개', 0, '차량·한 짝', 'vehicles, single items'],
    'quyển': ['권', 0, '책', 'books'], 'cuốn': ['권', 0, '책', 'books'], 'tờ': ['장', 0, '종이', 'sheets'], 'bức': ['통|점', 0, '편지·그림', 'letters, pictures'],
    'người': ['명', 0, '사람', 'people'], 'ngôi': ['채', 0, '집·별', 'houses, stars'], 'căn': ['채|칸', 0, '집·방', 'houses, rooms'], 'cây': ['그루|자루', 0, '나무·가늘고 긴 것', 'trees, sticks'],
    'đôi': ['쌍|켤레', 0, '짝', 'pairs'], 'ly': ['잔', 0, '잔', 'glasses'], 'cốc': ['잔', 0, '잔', 'cups'], 'chai': ['병', 0, '병', 'bottles'],
    'bát': ['그릇', 0, '그릇', 'bowls'], 'chén': ['그릇|잔', 0, '그릇·잔', 'bowls, cups'], 'lần': ['번', 0, '횟수', 'times'], 'tấm': ['장', 0, '판·사진', 'sheets, photos']
  },
  ms: {
    'orang': ['명', 0, '사람', 'people'], 'ekor': ['마리', 0, '동물', 'animals'], 'buah': ['개', 0, '물건·과일', 'things, fruit'], 'biji': ['알|개', 0, '작은 것', 'small things'],
    'helai': ['장|벌', 0, '종이·옷', 'sheets, clothes'], 'lembar': ['장', 0, '종이', 'sheets'], 'batang': ['자루|그루', 0, '가늘고 긴 것·나무', 'sticks, trees'],
    'pasang': ['쌍|켤레', 0, '짝', 'pairs'], 'cangkir': ['잔', 0, '잔', 'cups'], 'gelas': ['잔', 0, '잔', 'glasses'], 'botol': ['병', 0, '병', 'bottles'],
    'piring': ['접시', 0, '접시', 'plates'], 'kali': ['번', 0, '횟수', 'times'], 'tangkai': ['송이', 0, '꽃', 'flowers'], 'unit': ['대', 0, '기계', 'units']
  },
  my: {
    'ယောက်': ['명', 0, '사람', 'people'], 'ကောင်': ['마리', 0, '동물', 'animals'], 'ခု': ['개', 0, '물건', 'things'], 'အုပ်': ['권', 0, '책', 'books'],
    'စီး': ['대', 0, '차량', 'vehicles'], 'ချပ်': ['장', 0, '얇은 것', 'flat things'], 'လုံး': ['개', 0, '둥근 것', 'round things'], 'ခွက်': ['잔', 0, '잔', 'cups'],
    'ပုလင်း': ['병', 0, '병', 'bottles'], 'ကြိမ်': ['번', 0, '횟수', 'times'], 'ပင်': ['그루', 0, '나무', 'trees']
  }
};
var CLS_FAM = { zh: 'zh', zhtw: 'zh', yue: 'zh', nan: 'zh', ja: 'ja', th: 'th', vi: 'vi', id: 'ms', ms: 'ms', my: 'my' };
var CLS_LABEL = { zh: ['양사', 'measure word'], ja: ['조수사', 'counter'], th: ['분류사', 'classifier'], vi: ['분류사', 'classifier'], ms: ['분류사', 'classifier'], my: ['분류사', 'classifier'] };
/* 숫자 · 지시어 → [값, 한국어 앞말, 영어] (값 0 = 수 대신 말) */
var CLS_NUM = {
  zh: { '一': 1, '二': 2, '兩': 2, '两': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10, '百': 100, '半': 0.5,
        '幾': [0, '몇', 'how many'], '几': [0, '몇', 'how many'], '這': [0, '이', 'this'], '这': [0, '이', 'this'], '那': [0, '그', 'that'], '彼': [0, '그', 'that'],
        '哪': [0, '어느', 'which'], '佗': [0, '어느', 'which'], '每': [0, '매', 'each'], '某': [0, '어떤', 'some'], '整': [0, '온', 'whole'] },
  ja: { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10, '百': 100, '何': [0, '몇', 'how many'] },
  th: { 'หนึ่ง': 1, 'สอง': 2, 'สาม': 3, 'สี่': 4, 'ห้า': 5, 'หก': 6, 'เจ็ด': 7, 'แปด': 8, 'เก้า': 9, 'สิบ': 10, 'กี่': [0, '몇', 'how many'] },
  vi: { 'một': 1, 'hai': 2, 'ba': 3, 'bốn': 4, 'năm': 5, 'sáu': 6, 'bảy': 7, 'tám': 8, 'chín': 9, 'mười': 10, 'mấy': [0, '몇', 'how many'], 'mỗi': [0, '매', 'each'] },
  ms: { 'satu': 1, 'dua': 2, 'tiga': 3, 'empat': 4, 'lima': 5, 'enam': 6, 'tujuh': 7, 'delapan': 8, 'lapan': 8, 'sembilan': 9, 'sepuluh': 10, 'beberapa': [0, '몇', 'several'], 'se': 1 },
  my: { 'တစ်': 1, 'နှစ်': 2, 'သုံး': 3, 'လေး': 4, 'ငါး': 5, 'ခြောက်': 6, 'ခုနစ်': 7, 'ရှစ်': 8, 'ကိုး': 9, 'ဆယ်': 10 }
};
var JA_KANA = { 'ひとつ': ['つ', 1], 'ふたつ': ['つ', 2], 'みっつ': ['つ', 3], 'よっつ': ['つ', 4], 'いつつ': ['つ', 5], 'むっつ': ['つ', 6], 'ななつ': ['つ', 7], 'やっつ': ['つ', 8], 'ここのつ': ['つ', 9], 'ひとり': ['人', 1], 'ふたり': ['人', 2] };
var KO_NATIVE = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'];
var KO_SINO = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구', '십'];
var EN_NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
function clsDigits(s) { return String(s).replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); }).replace(/[๐-๙]/g, function (c) { return String(c.charCodeAt(0) - 0x0E50); }).replace(/[၀-၉]/g, function (c) { return String(c.charCodeAt(0) - 0x1040); }); }
/* 수 표현 읽기: 숫자, 한자 수(二十三 등), 단어 수, 지시어 */
function clsNum(fam, s) {
  if (!s) return null;
  var d = clsDigits(s);
  if (/^\d+$/.test(d)) return { n: +d };
  var T0 = CLS_NUM[fam] || {}, v = T0[s.toLowerCase ? s.toLowerCase() : s];
  if (v !== undefined) return Array.isArray(v) ? { n: 0, ko: v[1], en: v[2] } : { n: v };
  if (fam === 'zh' || fam === 'ja') {
    var ch = Array.from(s), total = 0, cur = 0, ok = ch.length > 0;
    ch.forEach(function (c) {
      var x = T0[c];
      if (typeof x !== 'number') { ok = false; return; }
      if (x === 10 || x === 100) { total += (cur || 1) * x; cur = 0; } else cur = x;
    });
    if (ok) return { n: total + cur };
    var dem = T0[ch[0]];
    if (Array.isArray(dem) && ch.length > 1) { var rest = clsNum(fam, ch.slice(1).join('')); if (rest && rest.n) return { n: rest.n, ko: dem[1], en: dem[2] }; }
  }
  return null;
}
function clsKoNum(n, sino) {
  if (n === 0.5) return '반';
  if (!n || n % 1) return String(n);
  var arr = sino ? KO_SINO : KO_NATIVE;
  if (n <= 10) return arr[n];
  if (!sino && n === 20) return '스무';
  return String(n);
}
/* 단어(앞 단어 포함)를 보고 양사 정보를 만든다. 없으면 null */
function clsLookup(id, prev, w, next) {
  var fam = CLS_FAM[id];
  if (!fam || !w) return null;
  var D = CLS[fam], hit = null, num = null, raw = String(w), low = raw.toLowerCase();
  if (fam === 'ja' && JA_KANA[raw]) { hit = JA_KANA[raw][0]; num = { n: JA_KANA[raw][1] }; }
  if (!hit && D[low]) {
    var pn = clsNum(fam, prev);
    if (pn) { hit = low; num = pn; }
    else if (fam === 'th' && /^(นี้|นั้น|โน้น)$/.test(next || '')) { hit = low; num = { n: 0, ko: { 'นี้': '이', 'นั้น': '그', 'โน้น': '저' }[next], en: next === 'นี้' ? 'this' : 'that' }; }
  }
  if (!hit && fam === 'ms' && /^se/.test(low) && D[low.slice(2)] && low !== 'sekali') { hit = low.slice(2); num = { n: 1 }; }
  if (!hit && (fam === 'th' || fam === 'my')) {
    Object.keys(D).forEach(function (k) {
      if (hit || raw.length <= k.length || raw.slice(-k.length) !== k) return;
      var p3 = clsNum(fam, raw.slice(0, -k.length));
      if (p3) { hit = k; num = p3; }
    });
  }
  if (!hit && (fam === 'zh' || fam === 'ja' || false)) {
    var chars = Array.from(raw);
    for (var L = Math.min(3, chars.length - 1); L >= 1 && !hit; L--) {
      var cl = chars.slice(-L).join(''), pre = chars.slice(0, -L).join('');
      if (D[cl]) { var p2 = clsNum(fam, pre); if (p2) { hit = cl; num = p2; } }
    }
  }
  if (!hit) return null;
  if ((hit === '點' || hit === '点') && num.n === 1 && fam === 'zh') return null; /* 一點 = 조금 */
  return { fam: fam, cl: hit, d: D[hit], num: num };
}
var CLS_PEOPLE = /^(人|朋友|學生|学生|老師|老师|孩子|小孩|醫生|医生|同學|同学|哥哥|姐姐|弟弟|妹妹|女人|男人|客人|警察|人家|囡仔|朋友們|同事|老闆|老板|先生|小姐|女孩|男孩)$/;
var CLS_THING = /^(路|河|街|線|线|褲子|裤子|毛巾|新聞|新闻|消息|裙子|領帶|领带|蛇)$/;
var CLS_ANIMAL = /^(狗|貓|猫|魚|鱼|鳥|鸟|雞|鸡|牛|豬|猪|馬|马|羊|兔子|老鼠|熊|狗仔|貓仔)$/;
function clsText(info, prevMean, nextW) {
  var d = info.d, num = info.num, lab = CLS_LABEL[info.fam];
  if (isKo()) {
    var units = d[0].split('|'), sino = !!d[1], head;
    if (units.length > 1) {
      /* 문맥으로 단위 고르기: 문장 속 뜻에 들어 있는 단위, 또는 뒤에 오는 명사(사람·동물) */
      var pick = units.filter(function (u) { return prevMean && prevMean.indexOf(u) >= 0; });
      if (!pick.length && nextW && info.fam === 'zh') {
        var nx = [].concat(nextW);
        if (nx.some(function (w) { return CLS_PEOPLE.test(w); }) && units.indexOf('명') >= 0) pick = ['명'];
        else if (nx.some(function (w) { return CLS_ANIMAL.test(w); }) && units.indexOf('마리') >= 0) pick = ['마리'];
        else if (nx.some(function (w) { return CLS_THING.test(w); }) && units.indexOf('개') >= 0) pick = ['개'];
      }
      if (pick.length === 1) units = pick;
    }
    if (num.n) head = units.map(function (u) { var k = clsKoNum(num.n, sino); return k + (/^\d/.test(k) ? '' : ' ') + u; }).join('·');
    else head = (num.ko || '') + ' ' + units.join('·');
    return head + ' — ' + lab[0] + ' ' + info.cl + ': ' + d[2];
  }
  var en = num.n ? (num.n <= 10 && num.n % 1 === 0 ? EN_NUM[num.n] : String(num.n)) : (num.en || '');
  return en + ' — ' + lab[1] + ' ' + info.cl + ': ' + d[3];
}
/* 단어 목록 전체에 양사 뜻을 덧씌운다 (번역에서 생략 표시는 유지) */
function applyCls(id, list) {
  if (!CLS_FAM[id]) return;
  list.forEach(function (it, i) {
    var info = clsLookup(id, list[i - 1] && list[i - 1].w, it.w, list[i + 1] && list[i + 1].w);
    if (!info) return;
    var om = String(it.mean || '').indexOf(T('w_omit')) >= 0;
    it.mean = clsText(info, om ? '' : it.mean, list.slice(i + 1, i + 7).map(function (x) { return x.w; })) + (om ? ' ' + T('w_omit') : '');
  });
}

TM.applyCls = applyCls; TM.clsLookup = clsLookup; TM.CLS = CLS;
};
