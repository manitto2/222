# Marketer Portfolio

마케터 1인 소개용 원페이지 포트폴리오입니다. 빌드 도구나 npm 설치 없이 정적 파일 3개로 동작합니다.

```
index.html   전체 마크업
styles.css   디자인 토큰 + 레이아웃 + 애니메이션
main.js      스크롤 인터랙션 (의존성 없음)
```

## 로컬에서 열어보기

```bash
python3 -m http.server 8000
```

브라우저에서 http://localhost:8000 접속.

## 내 내용으로 바꾸기

### 1. 이름 — `YOUR NAME` 4곳

현재 이름은 플레이스홀더입니다. `index.html`에서 `YOUR NAME`을 찾아 모두 바꿔주세요.

| 위치 | 설명 |
| --- | --- |
| `<title>` | 브라우저 탭, 검색 결과 제목 |
| `og:title` | 카톡·슬랙에 링크 공유할 때 뜨는 제목 |
| `.nav__mark` | 좌측 상단 로고 자리 |
| `.footer__inner` | 하단 저작권 표기 |

에디터의 전체 찾아바꾸기로 `YOUR NAME` → 본인 이름 한 번에 처리하면 됩니다.
상단 로고의 `YOUR&nbsp;NAME`은 줄바꿈 방지용 공백이라 그대로 두거나 일반 공백으로 바꿔도 됩니다.

### 2. 포인트 컬러 — 한 줄

`styles.css` 상단 `:root`의 `--accent` 값만 바꾸면 배지, 링크, 강조 텍스트가 전부 따라옵니다.

```css
--accent: #4A3AFF;               /* 이 줄 */
--accent-soft: rgba(74, 58, 255, 0.08);  /* 같은 색의 8% 투명도로 맞춰주세요 */
```

Contact 섹션의 밝은 보라(`#A79BFF`)는 어두운 배경 위 가독성을 위해 별도로 지정돼 있습니다. 색을 크게 바꾸신다면 이 값도 같이 조정하세요.

### 3. 작업물 — 지금은 전부 샘플입니다

Work 섹션의 세 카드는 **가상의 샘플**이고, 각 카드에 `Sample Project` 배지가 붙어 있습니다.
실제 클라이언트 실적이 아니라는 안내 문구도 섹션 상단(`.work__notice`)에 있습니다.

실제 작업물로 교체하실 때:

1. 카드 내용을 본인 프로젝트로 바꾸고
2. **`<span class="badge">Sample Project</span>` 줄을 지우고**
3. 카드가 전부 실제 작업물이 되면 `.work__notice` 문단도 삭제

세 개가 섞여 있는 동안에는 샘플 카드의 배지를 반드시 남겨두세요. 면접이나 미팅에서 어떤 게 실제 경험인지 서로 어긋나면 곤란해집니다.

성과 수치를 넣으실 때는 실제로 근거를 댈 수 있는 숫자만 쓰시길 권합니다. 지금 구조(문제 정의 → 타겟 인사이트 → 전략 → 실행안)는 숫자가 없어도 사고 과정으로 설득되도록 짜여 있습니다.

### 4. 그 밖에 손볼 곳

- **연락처**: `index.html`의 `mailto:wjdgns6444@gmail.com` (Contact 섹션)
- **소개 문구**: `.hero__title`, `.hero__desc`, `.about__lead`
- **강점 3가지**: `.about__points`
- **스킬 태그**: `.skills` 안의 `.chips` 항목들 — 실제로 다뤄본 툴만 남기세요
- **메타 설명**: `<meta name="description">`, `og:description`

## 배포

정적 파일이라 Vercel에서 별도 설정이 필요 없습니다.

1. 이 폴더를 GitHub 저장소에 push
2. [vercel.com/new](https://vercel.com/new) → 저장소 Import
3. Framework Preset은 **Other**, 나머지 기본값 그대로 → Deploy

이후 `git push` 할 때마다 자동으로 다시 배포됩니다.

## 참고

- 폰트는 Pretendard를 CDN에서 불러옵니다. 오프라인에서는 시스템 폰트로 대체됩니다.
- `prefers-reduced-motion`을 켠 사용자에게는 모든 애니메이션이 자동으로 꺼집니다.
- JavaScript가 꺼져 있어도 콘텐츠는 정상적으로 보입니다.
