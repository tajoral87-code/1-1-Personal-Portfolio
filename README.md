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

문의 양식은 입력값 검증 기능을 구현한 것으로 실제 이메일을 전송하지 않습니다.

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