# insidepick — 인사이드픽 번호형 링크페이지

배포 주소: https://benefilm.github.io/insidepick/ (GitHub Pages · `main` 브랜치 루트)

## 번호 규칙 (고정 번호 — 절대 밀리지 않음)

- **가장 오래된 제품 = `001`**, 새 제품은 다음 번호로 하나씩 올린다. 현재 마지막 번호 `007` → **다음 번호 `008`**.
- 기존 제품 번호는 새 제품이 들어와도 바꾸지 않는다. 영상 대본·댓글에서 번호로 안내하므로 번호가 밀리면 안 된다.
- 화면 표시 순서는 **번호가 1번부터 올라가는 오름차순**(`001`, `002`, `003` … `007`). 맨 위 `001` · 맨 아래가 가장 최신 번호.
- 새 제품 추가 시 `index.html`의 `#productGrid` **맨 아래**에 카드를 넣고 아래를 반드시 채운다.
  - `data-no="008"` — 3자리 고정 번호
  - `data-keywords="한글·영문 검색어 …"` — 검색창에서 찾을 키워드(제품명·약어·영문명)
  - `href="https://link.coupang.com/a/…"`(쿠팡) 또는 인스타360 공식 제휴 링크(`https://store.insta360.com/kr/product/…?utm_source=AffiliateCenter&utm_medium=copylink&utm_term=INRYDDW`) 와 `target="_blank" rel="noopener noreferrer sponsored"` — 제휴 링크 그대로 유지
  - `<span class="num-badge">008</span>` — 카드 왼쪽 번호 배지
- Threads·YouTube Shorts 링크는 상단에 유지하고, 브랜드 구매 혜택(Insta360, 제작 소프트웨어)과 Dehancer 코드·리뷰는 상품 그리드 하단에 둔다. 상품 번호는 부여하지 않는다.
- 하단 제휴 고지 문구(쿠팡 파트너스, Artlist, Insta360, Dehancer)는 그대로 유지한다.

## 현재 번호표

| 번호 | 제품 | 링크 |
|---|---|---|
| 001 | UGREEN 100W GaN 3포트 고속 충전기 | https://link.coupang.com/a/jDwh8cATtI |
| 002 | 삼성 T7 Shield 2TB | https://link.coupang.com/a/jIrhVA4L2y |
| 003 | 스몰리그 VB50 50Wh | https://link.coupang.com/a/jIrDTum4vk |
| 004 | K&F 가변 ND 67mm | https://link.coupang.com/a/jIrOWFG7xs |
| 005 | 홀리랜드 라크 M2 콤보 무선마이크 | https://link.coupang.com/a/jLSPFO6n80 |
| 006 | 아마란 에이스 25c 포켓 LED | https://link.coupang.com/a/jPdH6K2o0G |
| 007 | Insta360 Ace Pro 2 (공식 스토어 제휴 `INRYDDW`) | https://store.insta360.com/kr/product/ace-pro-2?utm_source=AffiliateCenter&utm_medium=copylink&utm_term=INRYDDW |

## 검색

- 목록 위 검색창에서 실시간 필터링.
- 숫자만(`3`, `03`, `003`, `003번`, `#003`) 입력하면 그 번호와 정확히 일치하는 제품만 표시.
- 한글·영문 키워드(`라크`, `필터`, `마이크`, `SSD`, `T7` 등)는 제품명·설명·`data-keywords`·이미지 alt에서 부분 일치.
- 결과 없음: `일치하는 제품이 없습니다.`
- URL 지원: `?q=003`, `#q=003`, `#003` (검색어를 입력하면 주소의 `q`도 함께 갱신).

## 통합 혜택 페이지
- `insta360.html`: 25개 공식 Insta360 제휴 URL을 유지한다.
- `software.html`: Artlist·Motion Array 개인/Business와 Dehancer 코드. 기존 Artlist 계산기는 공개 원본으로 연결하며 검증된 UTM을 전달한다.
- `external-browser.js`: 인앱 브라우저에서 외부 브라우저 우선, 링크 복사와 현재 브라우저 선택 제공. 일반 브라우저에서는 원래 링크 그대로.
- `tracking.js`: 허용된 채널 UTM 및 Artlist ID만 처리. 쿠팡 및 Insta360 원본 제휴 URL을 변경하지 않는다.
