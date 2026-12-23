# DOYU | AI Portfolio

## 1. 프로젝트 소개

코디세이 AI 올인원 과정의 본과정 미션 1-1인 '나를 소개하는 웹페이지 처음부터 만들기' 프로젝트입니다.

HTML, CSS, JavaScript를 활용하여 자기소개, 기술 스택, 개발 프로젝트 및 문의 기능을 제공하는 반응형 포트폴리오 웹사이트를 구현했습니다.

## 2. 배포 주소

- Website: https://tajoral87-code.github.io/1-1-Personal-Portfolio/
- GitHub: https://github.com/tajoral87-code/1-1-Personal-Portfolio

## 3. 기술 스택

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)
- Git / GitHub
- GitHub REST API
- GitHub Pages
- VS Code / Live Server
- Formspree (이메일 전송 서비스)

외부 프론트엔드 프레임워크 및 라이브러리 없이 구현했습니다.

## 4. 주요 기능

| 기능 | 구현 내용 |
|---|---|
| 반응형 디자인 | PC, 태블릿, 모바일 화면 대응 |
| 네비게이션 | 햄버거 메뉴 및 부드러운 스크롤 |
| 다크 모드 | 테마 전환 및 localStorage 저장 |
| 스크롤 이벤트 | 헤더 스타일 변경 및 맨 위로 이동 |
| 등장 애니메이션 | IntersectionObserver 활용 |
| GitHub API | 공개 저장소 목록 동적 렌더링 |
| API 상태 관리 | 로딩, 성공, 오류, 빈 목록, 재시도 처리 |
| 입력값 검증 | 이름, 이메일, 메시지 유효성 검사 |
| 언어별 필터링 | GitHub 프로젝트를 프로그래밍 언어별로 분류 및 표시 |
| Hero 타이핑 효과 | 자기소개 문구의 타자기 애니메이션 |
| 시스템 테마 감지 | prefers-color-scheme 기반 자동 테마 적용 |
| 실제 이메일 전송 | Formspree API 연동 및 비동기 전송 |

## 5. 프로젝트 구조

```text
1-1-Personal-Portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.svg
└── screenshots/
    ├── desktop.png
    ├── mobile.png
    └── dark-mode.png
```

## 6. JavaScript 상태 관리

Event → State → Render 구조를 적용했습니다.

- 테마 전환 이벤트 → theme 상태 변경 → 화면 테마 갱신
- 메뉴 클릭 이벤트 → menuOpen 상태 변경 → 모바일 메뉴 갱신
- 스크롤 이벤트 → scrollY 상태 변경 → 헤더 및 버튼 갱신
- API 요청 → projects 및 projectStatus 상태 변경 → 프로젝트 목록 갱신
- 문의 양식 입력 및 제출 → formErrors 및 formStatus 변경 → 검증 결과 갱신

## 7. 주요 구현 기준

- 헤더 스타일 변경: 스크롤 60px 초과
- 맨 위로 이동 버튼: 스크롤 300px 초과
- IntersectionObserver threshold: 0.2
- GitHub API: async/await 및 try/catch 사용
- GitHub API 요청 제한 및 네트워크 오류 처리
- 사용자 테마 설정 유지
- 시맨틱 HTML 및 접근성 속성 적용

문의 양식은 입력값 검증 후 Formspree API를 통해 실제 이메일을 전송하며, 전송 중 상태와 성공 및 실패 상태를 처리합니다.

## 8. 실행 방법

1. GitHub 저장소를 Clone합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. Live Server를 이용하여 index.html을 실행합니다.

별도의 패키지 설치 과정은 필요하지 않습니다.

## 9. 실행 화면

### Desktop

![Desktop Screenshot](screenshots/desktop.png)

### Mobile

![Mobile Screenshot](screenshots/mobile.png)

### Dark Mode

![Dark Mode Screenshot](screenshots/dark-mode.png)

## 10. 학습 내용

이번 프로젝트를 통해 HTML의 문서 구조, CSS의 반응형 레이아웃, JavaScript의 이벤트 처리와 상태 관리, 외부 API 연동 및 GitHub Pages 배포 과정을 경험했습니다.

AI와 협업하여 웹사이트를 개발하고, 직접 실행 및 테스트하며 프론트엔드 개발의 전체 흐름을 학습했습니다.

## 11. 개발자

- DOYU
- GitHub: tajoral87-code
- Codyssey AI All-in-One
- Mission 1-1 Personal Portfolio
- 2026.12


## 12. 설계 원칙 및 기술 선택 이유

### 12-1. 시맨틱 HTML을 사용한 이유

시맨틱 HTML은 각 요소의 의미와 역할을 명확하게 표현하여 접근성, 검색엔진 최적화(SEO), 코드 가독성 및 유지보수성을 높인다.

| 태그 | 사용 목적 및 선택 이유 |
|---|---|
| `header` | 웹페이지의 상단 영역을 의미적으로 구분한다. |
| `nav` | 주요 탐색 메뉴임을 브라우저와 보조 기술에 전달한다. |
| `main` | 웹페이지의 핵심 콘텐츠를 구분한다. |
| `section` | 자기소개, 기술 스택, 프로젝트 등 주제별 콘텐츠를 구분한다. |
| `article` | 각각의 프로젝트를 독립적인 콘텐츠로 구성한다. |
| `footer` | 저작권 및 외부 링크 등 하단 정보를 제공한다. |

단순히 `div`만 사용하는 것보다 문서의 구조와 의미를 명확하게 전달할 수 있다.

### 12-2. addEventListener를 사용한 이유

HTML에 `onclick`과 같은 인라인 이벤트를 작성하지 않고 JavaScript의 `addEventListener()`를 사용하였다.

- HTML의 구조와 JavaScript의 동작을 분리할 수 있다.
- 하나의 요소에 여러 이벤트 리스너를 등록할 수 있다.
- 이벤트 처리 코드를 체계적으로 관리할 수 있다.
- 기능 수정 및 유지보수가 쉽다.

이벤트 위임(Event Delegation)은 이벤트 버블링을 이용하여 부모 요소에 이벤트 리스너를 등록하고 하위 요소의 이벤트를 처리하는 방식이다. 동적으로 생성되는 요소가 많을 때 이벤트 등록을 효율적으로 관리할 수 있다.

현재 프로젝트는 고정된 메뉴와 버튼을 중심으로 직접 이벤트를 등록하였다. 동적으로 생성되는 재시도 버튼에도 직접 이벤트를 등록한다. 향후 프로젝트 카드에 상호작용 기능이 많아지면 이벤트 위임을 적용할 수 있다.

### 12-3. 배열 filter와 map을 사용한 이유

GitHub API에서 반환된 저장소 배열에 `filter()`와 `map()`을 순차적으로 적용한다.

- `filter()` : 포크한 저장소를 제외하고 직접 관리하는 프로젝트를 선별한다.
- `map()` : 선별된 프로젝트 데이터를 각각의 HTML 카드 요소로 변환한다.
- `forEach()` : 메뉴 이벤트 등록 및 입력값 검증 등 배열 요소별 작업에 사용한다.

데이터 처리 순서:

GitHub API 요청 → 저장소 배열 수신 → filter() → state.projects 저장 → 상태 판단 → map() → 프로젝트 카드 렌더링

필터링 결과가 비어 있으면 empty 상태로 전환하여 안내 메시지를 표시한다.

### 12-4. Flexbox와 Grid를 선택한 이유

Flexbox는 주로 한 방향의 요소 배치에 적합하며, Grid는 행과 열을 동시에 관리하는 레이아웃에 적합하다.

| 적용 영역 | 기술 | 선택 이유 |
|---|---|---|
| 네비게이션 | Flexbox | 로고와 메뉴의 수평 정렬 |
| Hero 버튼 | Flexbox | 버튼 간격 및 중앙 정렬 |
| About Me | Flexbox | 화면 크기에 따른 세로·가로 배치 |
| Skills | Flexbox | 기술 목록의 유연한 줄바꿈 |
| Projects | Grid | 여러 프로젝트 카드의 행과 열 배치 |
| Footer | Flexbox | 하단 콘텐츠 정렬 |

프로젝트 카드에는 `auto-fit`과 `minmax()`를 활용하여 화면 너비에 따라 열 개수가 자동으로 조정되도록 구현하였다.

## 13. 주요 기능의 동작 원리

### 13-1. 반응형 디자인과 모바일 퍼스트

작은 모바일 화면을 기본으로 설계한 후 미디어쿼리를 통해 화면이 넓어질 때 레이아웃을 확장한다.

- 모바일: 세로 중심 레이아웃과 햄버거 메뉴
- 태블릿: 768px 이상에서 메뉴 및 콘텐츠 배치 확장
- 데스크톱: 1024px 기준의 넓은 화면 대응 확인

뷰포트가 축소되면 콘텐츠가 화면 너비에 맞게 재배치되며, 프로젝트 카드의 열 개수도 자동으로 조정된다.

모바일 퍼스트 방식은 작은 화면의 제약을 먼저 고려하고 필요한 스타일을 점진적으로 확장할 수 있다는 장점이 있다.

모바일 기기는 데스크톱보다 처리 성능, 메모리, 네트워크 환경에 제약이 있을 수 있으므로 성능 최적화가 중요하다.

모바일 화면에 필요한 기본 스타일을 우선 적용하고, 넓은 화면에서만 필요한 레이아웃과 스타일을 미디어쿼리로 확장하면 불필요한 스타일 재정의와 복잡한 레이아웃 처리를 줄이는 데 도움이 된다.

또한 가벼운 SVG 이미지, 외부 프레임워크를 사용하지 않는 구조, IntersectionObserver를 활용한 등장 애니메이션 등을 통해 모바일 환경의 렌더링 부담을 줄이는 방향으로 설계하였다.

이러한 모바일 퍼스트 설계는 사용자의 기기 성능과 화면 크기를 고려하여 효율적인 렌더링과 사용자 경험을 제공하는 것을 목표로 한다. 다만 미디어쿼리만으로 CSS 다운로드 용량이 감소하는 것은 아니며, 실제 성능 개선 효과는 별도의 성능 측정을 통해 확인해야 한다.

### 13-2. CSS 변수 활용

`:root`에 색상, 글꼴, 간격, 테두리, 그림자 등의 공통 스타일 값을 정의하였다.

`var(--primary)`와 같은 CSS 변수를 재사용하여 버튼과 강조 색상의 일관성을 유지한다.

다크 모드에서는 `[data-theme="dark"]`의 변수 값을 변경하여 개별 요소의 스타일을 반복 수정하지 않고 전체 테마를 전환한다.

### 13-3. 다크 모드 및 localStorage

1. 페이지가 처음 로드되면 localStorage에 저장된 테마를 확인한다.
2. 유효한 저장값이 있으면 state.theme에 반영한다.
3. renderTheme()을 호출하여 화면과 버튼 아이콘을 변경한다.
4. 사용자가 테마 버튼을 클릭하면 상태를 변경한다.
5. 변경된 테마를 localStorage에 저장하고 화면을 갱신한다.

따라서 페이지를 새로고침하더라도 사용자가 선택한 테마를 유지할 수 있다.

### 13-4. 메뉴 및 스크롤 기능

| 기능 | 동작 원리 |
|---|---|
| 햄버거 메뉴 | 클릭 이벤트로 메뉴 상태를 변경하고 active 클래스를 적용한다. |
| 부드러운 스크롤 | CSS scroll-behavior를 이용하여 섹션으로 이동한다. |
| 헤더 변경 | 스크롤 위치가 60px을 초과하면 scrolled 클래스를 적용한다. |
| 맨 위로 이동 | 스크롤 위치가 300px을 초과하면 버튼을 표시한다. |
| 등장 애니메이션 | IntersectionObserver로 콘텐츠의 화면 진입을 감지한다. |

IntersectionObserver의 threshold는 0.2로 설정하여 관찰 대상이 화면에 진입할 때 등장 효과를 적용한다.

### 13-5. GitHub API와 비동기 처리

fetch(), async/await, try/catch를 사용하여 GitHub REST API 데이터를 비동기적으로 가져온다.

비동기 처리를 사용하면 API 응답을 기다리는 동안에도 웹페이지의 다른 기능을 이용할 수 있다.

| 상태 | 화면 표시 |
|---|---|
| loading | 프로젝트를 불러오는 중이라는 안내 |
| success | 프로젝트 개수 및 카드 목록 |
| empty | 표시할 프로젝트가 없다는 안내 |
| error | 오류 메시지 및 다시 시도 버튼 |

HTTP 응답 상태와 데이터 형식을 확인하고, 403 또는 429 응답은 API 접근 제한이나 요청 한도 초과 상황으로 처리한다.

네트워크 연결에 실패하면 catch에서 오류 상태를 설정하고 renderProjects()를 호출한다.

다시 시도 버튼을 클릭하면 fetchProjects()를 다시 실행하여 로딩 상태부터 API 요청을 재수행한다.

### 13-6. 문의 양식 유효성 검사

이름, 이메일, 메시지의 필수 입력 여부를 검사하고 정규표현식을 이용하여 이메일 형식을 검증한다.

잘못된 입력값은 해당 입력란 아래에 오류 메시지로 표시한다.

사용자가 오류가 발생한 입력란을 수정하면 input 이벤트를 통해 다시 검증하고, 유효한 값이 입력되면 오류 메시지를 제거한다.

submit 이벤트에서 preventDefault()를 사용하여 기본 폼 제출 동작을 방지한다.

모든 입력값이 유효하면 성공 메시지를 표시하고 입력란을 초기화한다. 실제 이메일 전송 기능은 구현 범위에 포함하지 않았다.

이름과 이메일 입력란에는 autocomplete 속성을 지정하여 브라우저 자동완성을 지원한다.

## 14. Event → State → Render 설계

사용자 이벤트가 발생하면 상태 객체를 변경하고, 해당 상태에 맞는 렌더링 함수를 호출하는 구조로 구현하였다.

| Event | State | Render |
|---|---|---|
| 테마 버튼 클릭 | state.theme | renderTheme() |
| 햄버거 메뉴 클릭 | state.menuOpen | renderMenu() |
| 페이지 스크롤 | state.scrollY | renderScroll() |
| API 요청 및 응답 | state.projects, state.projectStatus | renderProjects() |
| 문의 양식 입력 및 제출 | state.formErrors, state.formStatus | renderForm() |

상태를 한곳에서 관리하고 화면 갱신 로직을 분리함으로써 데이터와 UI의 일관성을 유지하고 유지보수성을 높였다.

## 15. 파일별 역할과 책임

| 파일 | 역할 |
|---|---|
| index.html | 웹페이지 구조, 콘텐츠 및 접근성 속성 |
| css/style.css | 디자인, 레이아웃, 반응형 스타일 및 테마 |
| js/main.js | 이벤트 처리, 상태 관리, API 통신 및 렌더링 |
| images/profile.svg | 임시 프로필 이미지 |
| screenshots/ | PC, 모바일, 다크 모드 실행 화면 |
| README.md | 프로젝트 소개, 설계 근거 및 실행 방법 |

HTML, CSS, JavaScript의 역할을 분리하여 각 파일을 독립적으로 수정하고 관리할 수 있도록 구성하였다.

## 16. 기능 테스트 및 검증

- PC 및 모바일 화면 표시 확인
- 반응형 레이아웃 확인
- 햄버거 메뉴 열기 및 닫기
- 다크 모드 전환
- GitHub API 프로젝트 목록 출력
- 개발자 도구를 이용한 API 요청 강제 차단
- API 오류 메시지 및 다시 시도 버튼 확인
- API 차단 해제 후 프로젝트 목록 복구 확인
- 문의 양식 입력값 검증
- autocomplete 속성 추가 후 브라우저 Issues 해결 확인
- GitHub 저장소 및 GitHub Pages 배포 확인

외부 프레임워크 없이 순수 HTML, CSS, JavaScript를 활용하여 구현하였다.