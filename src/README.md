# 토마스 다국어말하기연습기 — 코드 구조 (v3)

## 항상 불러오는 부분 (`src/`, 빌드 때 하나로 합쳐 index.html 안에 들어감)

| 파일 | 담당 | 고칠 일이 생기면 |
|---|---|---|
| `core.js` | 모듈 불러오기(TM.need), 언어 목록, 화면 언어(T), 저장, 언어 감지 | 언어 추가, 화면 문구 구조 |
| `translate.js` | **번역부**: DeepL·MyMemory, 병음·월핑·일본어 읽기·힌디어·IPA, 검색 | 번역·발음 표기 오류 |
| `nan.js` | **민난어부**: 대만어 낱말 바꾸기, 萌典 단어 나누기, 로마자 변환, 변조 | 대만어 변환 오류 |
| `speech.js` | **소리부**: 음성 재생, 민난어 녹음·AI, 음성 인식, 발음 점수 | 소리·점수 문제 |
| `words.js` | **단어부**: 단어 나누기, 문장 속 뜻(DeepL 꼬리표), 문법 패널 | 단어 뜻 오류 |
| `practice.js` | **연습부**: 따라 말하기, 민난어 따라 말하기, 성조 연습, 복습 | 연습 기능 |
| `ui.js` | 결과 화면, 학습장, 기록, 메모, 설정, 문의, 탭, 라이선스 | 화면 배치 |
| `events.js` | 버튼 동작 연결 (모듈은 `TM.acts[이름]`으로 추가) | 새 버튼 |
| `start.js` | 모듈에 내보내기, 시작 | — |

## 필요할 때만 불러오는 모듈 (`web/js/이름.js`)

| 모듈 | 언제 | 원본 |
|---|---|---|
| `grammar` | 문법 버튼 | main_old.js의 GRAM + `gram_en.js` |
| `cls` | 단어 버튼 | `mod/cls.js` (양사·조수사·분류사 사전) |
| `help-ko`, `help-en` | 더보기 탭 | `help_ko.html`, `help_en.html` |
| `lang-xx` | 화면 언어를 한국어·영어 외로 바꿀 때 | `i18n_more.js` |
| `seg` | 태국어·미얀마어·베트남어 단어 나누기 | `mod/seg.js` (위키낱말사전 + 최소 분할) |
| `drill` | 카드의 **말하기 훈련**, 복습 탭의 듣기만 하기 · 자주 틀리는 소리 | `mod/drill.js` (쉐도잉 · 끝에서부터 쌓기 · 녹음 비교/음높이 · 말투) |
| `role` | 복습 탭의 **상황 대화** | `mod/role.js` (한국어 대본 9개, 처음 한 번 번역해 기기에 저장) |
| 새 연습 기능 | 해당 버튼 | `mod/새모듈.js` |

모듈 파일 형식: `(window.TM_DEFS = window.TM_DEFS || {})['이름'] = function (TM) { ... };`
모듈 안에서는 `TM.T`, `TM.esc`, `TM.say`, `TM.listen`, `TM.cur()` 등 `start.js`에서 내보낸 것만 써요. (연습용: `TM.speakP` 끝날 때까지 기다리는 읽기, `TM.runFollow` 따라 말하기+점수, `TM.record` 녹음, `TM.segAsync` 단어 나누기, `TM.dl.post` DeepL)

연습 기록은 `S.prac`(자주 틀리는 소리 `miss`, 말하기 속도 `flu`)에, 복습 간격은 학습장 항목의 `due`·`last`에 저장돼요.

## 빌드
`VER=v3.x bash t/build3.sh` → `v2/thomas_multilang_v2.html`(한 파일판, 모듈 포함)과 `web/`(설치판, 모듈 분리)
