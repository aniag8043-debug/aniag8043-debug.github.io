# Naengsu Studio — 통합 랜딩 허브 (GitHub Pages)

`https://aniag8043-debug.github.io/` — Naengsu Studio(냉수 스튜디오)의 모든 무료·유료 상품과 콘텐츠 채널을 한 곳에 모은 단일 페이지 랜딩 허브. **지출 0원** (GitHub Pages 무료 호스팅, 공개 레포 `aniag8043-debug/aniag8043-debug.github.io`).

## 구성

| 항목 | 내용 |
| --- | --- |
| 공개 URL | https://aniag8043-debug.github.io/ |
| 레포 | `https://github.com/aniag8043-debug/aniag8043-debug.github.io` (Public · GitHub Pages `main` / root) |
| 페이지 | `index.html` — 단일 HTML + 인라인 CSS, 외부 의존성 없음 (폰트·커버·OG 이미지 모두 레포 내 `assets/` 로컬) |
| 브랜드 | Naengsu Studio (냉수 스튜디오) — Calm 2027 Systems & Practical AI Workflows |
| 상단 배너 | 🎉 Launch Special — 50% Off Gumroad Digital Products · Code: `LAUNCH50` auto-applied |
| 섹션 1 | **Free Starters & Open Resources** — 무료 스타터 킷($0), Notion 영문판, Notion 한국어판, GitHub 2027 AI Prompt OS Starter, Substack, itch.io, YouTube `@naengsu-ai`, Pinterest (+ Medium·DEV·Hashnode 링크 스트립) |
| 섹션 2 | **Digital Products (50% Off with `LAUNCH50`)** — 검로드 유료 6종 카드: 원가 취소선 + 할인가($3.50~$7.50) + `?code=LAUNCH50&utm_source=hub&utm_medium=organic` 직통 링크 |
| 섹션 3 | **Books & Domestic Stores (In Review / Coming Soon)** — Amazon KDP 5종(eBook 3 + Paperback 2), 크몽 3종(한국어), 작가와 「실무 AI 프롬프트 35선」 |
| AI 표기 | 푸터 `AI disclosure` 문단 + 각 상품 페이지·스토어에 기재된 AI 활용 고지 안내 |
| 접근성 | 시맨틱 랜드마크, skip link, `:focus-visible`, `prefers-reduced-motion`, alt 텍스트, `lang="ko"` 한국어 구간 표기 |

## 링크 규칙 (UTM)

- 검로드 유료 6종: `https://aniag7.gumroad.com/l/<slug>?code=LAUNCH50&utm_source=hub&utm_medium=organic`
  - `2027-minimalist-planner` ($9 → **$4.50**)
  - `30-ai-prompts-busy-professionals` ($7 → **$3.50**)
  - `2027-second-brain-life-os` ($12 → **$6.00**)
  - `executive-ai-prompt-bible` ($15 → **$7.50**)
  - `simple-kawaii-2027-planner` ($9 → **$4.50**)
  - `pink-coquette-glam-2027-planner` ($11 → **$5.50**)
- 검로드 스토어: `https://aniag7.gumroad.com/?code=LAUNCH50&utm_source=hub&utm_medium=organic`
- 무료 스타터 킷: `https://aniag7.gumroad.com/l/free-starter-kit?utm_source=hub&utm_medium=organic`
- 노션 영문판: `https://instinctive-cosmonaut-d07.notion.site/2027-Minimalist-Weekly-OS-and-AI-Prompt-Starter-Free-aed4392b4ec8832f95158187fd357faf?utm_source=hub&utm_medium=organic`
- 노션 한국어판: `https://instinctive-cosmonaut-d07.notion.site/2027-AI-OS-5444392b4ec8828e995c814e1ed6879a?utm_source=hub&utm_medium=organic`
- GitHub: `https://github.com/aniag8043-debug/2027-ai-prompt-os-starter?utm_source=hub&utm_medium=organic`
- Substack: `https://naengsustudio.substack.com/?utm_source=hub&utm_medium=organic`
- itch.io: `https://naengsustudio.itch.io/?utm_source=hub&utm_medium=organic`
- Pinterest: `https://www.pinterest.com/aniag8043/?utm_source=hub&utm_medium=organic`
- YouTube `@naengsu-ai`: `https://www.youtube.com/@naengsu-ai` (채널 링크는 UTM 없이 유지)
- Medium · DEV · Hashnode: 각 `?utm_source=hub&utm_medium=organic`

> 주의: Gumroad 체크아웃에는 코드 입력란이 없어 `?code=LAUNCH50` 파라미터로만 할인이 적용된다. 그래서 허브의 모든 유료 링크에 `code=LAUNCH50` 을 포함한다.

## 파일 구조

```
projects/zero-base-income/hub/
├── index.html                 # 랜딩 페이지 본체 (업로드 대상)
├── README.md                  # 이 문서 (레포 README 겸용, 업로드 대상)
├── build_assets.py            # 폰트 복사 · 커버 리사이즈(800×450) · OG 이미지(1200×630) · favicon 생성
├── publish_hub.py             # GitHub REST API 업로드 + 레포 생성 + GitHub Pages 활성화 + 검증
├── assets/
│   ├── favicon.svg
│   ├── og-image-1200x630.jpg
│   ├── cover-free-starter-kit.jpg
│   ├── cover-1-minimalist-planner.jpg … cover-6-pink-coquette-glam.jpg
│   └── fonts/ (EB Garamond 3종 · Inter 3종 · JetBrains Mono — 모두 SIL OFL)
└── screenshots/               # 검증용 데스크톱 · 모바일 스크린샷 (업로드 제외)
```

## 빌드 · 배포 · 수정 방법

```bash
cd projects/zero-base-income/hub
python3 build_assets.py       # 커버·OG·폰트 자산 재생성 (gumroad/ 원본에서 복사)
GITHUB_NAENGSUSTUDIO_PAT=... python3 publish_hub.py   # 실제 실행 시 셸 환경변수 $GITHUB_NAENGSUSTUDIO_PAT 사용
```

- `publish_hub.py` 는 업로드 대상: `index.html` · `.nojekyll` · `README.md` · `assets/**`. `screenshots/`·`*.py` 는 제외.
- 인증: 금고 named secret `GITHUB_NAENGSUSTUDIO_PAT` (계정 `aniag8043-debug`, classic PAT `public_repo`, ~2027-01-20 만료). 셸 `git`/`gh` 는 프록시 차단이라 REST API로만 푸시한다.
- 가격·할인·신규 승인 상품이 바뀌면 `index.html` 의 해당 카드만 고치고 `publish_hub.py` 를 다시 실행하면 된다 (blobs → tree → commit → ref fast-forward, 히스토리 보존).
- 커버 이미지를 바꾸려면 `../gumroad/product-*/cover-1280x720.jpg` 를 교체한 뒤 `build_assets.py` → `publish_hub.py` 순서로 재실행.

## 검증 기록 (2026-12-21)

- 공개 URL `https://aniag8043-debug.github.io/` **HTTP 200** · `Content-Type: text/html; charset=utf-8` · `Strict-Transport-Security` · `http://` → `https://` **301**
- GitHub Pages API: `status: built` · `build_type: legacy` · `source: {branch: main, path: /}` · `https_enforced: true`
- 콘텐츠: `Calm 2027 systems` · `LAUNCH50` 29회 · `utm_source=hub` 22곳 · `AI disclosure` 1곳
- 자산: `index.html` · `README.md` · `.nojekyll` · `assets/` 16개 = 총 19파일, 외부 링크 23개 모두 응답 200 (itch.io 간헐 503 · Medium 봇 403은 페이지 자체는 정상)
- 렌더링 검증: 데스크톱 1920×945 · 모바일 390px(iframe 래퍼로 실제 390px 렌더링 확인 후 래퍼 삭제) — 폰트 로드 `loaded`, 커버 6장 800×450 `complete`
- 커밋: `e46c4dce`(허브 전체 업로드) → `307afc08`(모바일 헤더 한 줄) → `cb4697e`(히어로 스탯) → `864c0f1d`(QA 래퍼 삭제) → README 갱신
- 스크린샷 `screenshots/` 13장: 데스크톱 7(`hub-desktop-top` · `free` · `products-top` · `products-mid` · `products-bottom` · `books` · `footer`) · 모바일 6(`hub-mobile-top` · `free` · `free-cards` · `products` · `books` · `footer`)

## AI 활용 표기

이 페이지의 카피·디자인·커버 합성은 AI 어시스턴트(Pickle)의 도움으로 초안 작성·편집했고, 발행자가 방향을 정하고 검토했다. 페이지 하단 `AI disclosure` 문단에 명시.
