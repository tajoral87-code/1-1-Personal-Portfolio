
"use strict";

// ========================================
// 1. DOM 요소 선택
// ========================================

const root = document.documentElement;
const header = document.querySelector("#header");
const themeToggle = document.querySelector("#theme-toggle");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");
const scrollTopButton = document.querySelector("#scroll-top");
const revealElements = document.querySelectorAll(".reveal");

const projectStatus = document.querySelector("#project-status");
const projectList = document.querySelector("#project-list");

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

const GITHUB_USERNAME = "tajoral87-code";
const GITHUB_API =
    `https://api.github.com/users/${GITHUB_USERNAME}/repos`;


// ========================================
// 2. 애플리케이션 상태 관리
// ========================================

const state = {
    theme: "light",
    menuOpen: false,
    scrollY: 0,
    projects: [],
    projectStatus: "idle",
    projectError: "",
    formErrors: {},
    formStatus: ""
};


// ========================================
// 3. 다크 모드
// ========================================

const renderTheme = () => {
    root.dataset.theme = state.theme;

    const isDark = state.theme === "dark";

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "라이트 모드 전환" : "다크 모드 전환"
    );
};

const initializeTheme = () => {
    try {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark" || savedTheme === "light") {
            state.theme = savedTheme;
        }
    } catch (error) {
        console.warn("테마 설정을 읽을 수 없습니다.", error);
    }

    renderTheme();
};

themeToggle.addEventListener("click", () => {
    state.theme =
        state.theme === "light" ? "dark" : "light";

    try {
        localStorage.setItem("theme", state.theme);
    } catch (error) {
        console.warn("테마 설정을 저장할 수 없습니다.", error);
    }

    renderTheme();
});


// ========================================
// 4. 모바일 햄버거 메뉴
// ========================================

const renderMenu = () => {
    navMenu.classList.toggle("active", state.menuOpen);

    menuToggle.textContent = state.menuOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        String(state.menuOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        state.menuOpen ? "메뉴 닫기" : "메뉴 열기"
    );
};

menuToggle.addEventListener("click", () => {
    state.menuOpen = !state.menuOpen;
    renderMenu();
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        state.menuOpen = false;
        renderMenu();
    });
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.menuOpen) {
        state.menuOpen = false;
        renderMenu();
        menuToggle.focus();
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && state.menuOpen) {
        state.menuOpen = false;
        renderMenu();
    }
});


// ========================================
// 5. 스크롤 이벤트
// ========================================

const renderScroll = () => {
    header.classList.toggle(
        "scrolled",
        state.scrollY > 60
    );

    scrollTopButton.classList.toggle(
        "visible",
        state.scrollY > 300
    );
};

const handleScroll = () => {
    state.scrollY = window.scrollY;
    renderScroll();
};

window.addEventListener("scroll", handleScroll, {
    passive: true
});

scrollTopButton.addEventListener("click", () => {
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });
});


// ========================================
// 6. 스크롤 등장 애니메이션
// ========================================

const initializeReveal = () => {
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
        !("IntersectionObserver" in window) ||
        reducedMotion
    ) {
        revealElements.forEach((element) => {
            element.classList.add("visible");
        });

        return;
    }

    root.classList.add("js-enabled");

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.2
        }
    );

    revealElements.forEach((element) => {
        observer.observe(element);
    });
};


// ========================================
// 7. GitHub 프로젝트 카드 생성
// ========================================

const createProjectCard = (project) => {
    const {
        name,
        description,
        language,
        html_url,
        stargazers_count
    } = project;

    const card = document.createElement("article");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.textContent = name;

    const summary = document.createElement("p");
    summary.textContent =
        description || "프로젝트 설명이 없습니다.";

    const languageTag = document.createElement("span");
    languageTag.textContent =
        language || "Other";

    const stars = document.createElement("p");
    stars.textContent = `⭐ ${stargazers_count ?? 0}`;

    const link = document.createElement("a");
    link.textContent = "GitHub에서 보기";
    link.href = html_url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "btn btn-secondary";

    card.append(
        title,
        summary,
        languageTag,
        stars,
        link
    );

    return card;
};


// ========================================
// 8. GitHub 프로젝트 화면 렌더링
// ========================================

const renderProjects = () => {
    projectList.replaceChildren();
    projectStatus.textContent = "";

    projectList.setAttribute(
        "aria-busy",
        String(state.projectStatus === "loading")
    );

    if (state.projectStatus === "loading") {
        projectStatus.textContent =
            "GitHub 프로젝트를 불러오는 중입니다...";
        return;
    }

    if (state.projectStatus === "error") {
        projectStatus.textContent = state.projectError;

        const retryButton = document.createElement("button");

        retryButton.type = "button";
        retryButton.className = "btn btn-secondary";
        retryButton.textContent = "다시 시도";

        retryButton.addEventListener("click", fetchProjects);

        projectList.appendChild(retryButton);
        return;
    }

    if (state.projectStatus === "empty") {
        projectStatus.textContent =
            "공개된 GitHub 프로젝트가 없습니다.";
        return;
    }

    if (state.projectStatus === "success") {
        projectStatus.textContent =
            `총 ${state.projects.length}개의 프로젝트를 불러왔습니다.`;

        const cards = state.projects.map(createProjectCard);

        projectList.append(...cards);
    }
};


// ========================================
// 9. GitHub API 연동
// ========================================

const fetchProjects = async () => {
    state.projectStatus = "loading";
    state.projectError = "";
    state.projects = [];

    renderProjects();

    try {
        const response = await fetch(
            `${GITHUB_API}?sort=updated&direction=desc&per_page=100`,
            {
                headers: {
                    Accept: "application/vnd.github+json"
                }
            }
        );

        if (
            response.status === 403 ||
            response.status === 429
        ) {
            throw new Error(
                "GitHub API 접근 제한 또는 요청 한도 초과입니다. 잠시 후 다시 시도해주세요."
            );
        }

        if (response.status === 404) {
            throw new Error(
                "GitHub 계정을 찾을 수 없습니다."
            );
        }

        if (!response.ok) {
            throw new Error(
                `프로젝트 요청 실패: HTTP ${response.status}`
            );
        }

        const repositories = await response.json();

        if (!Array.isArray(repositories)) {
            throw new Error(
                "올바르지 않은 GitHub 응답입니다."
            );
        }

        // 포크한 저장소를 제외하고 직접 생성한 프로젝트만 선별
        state.projects = repositories.filter(
            (repository) => !repository.fork
        );

        state.projectStatus =
            state.projects.length > 0
                ? "success"
                : "empty";

    } catch (error) {
        state.projectStatus = "error";

        state.projectError =
            error instanceof TypeError
                ? "네트워크 연결을 확인하고 다시 시도해주세요."
                : error.message;

        console.error("GitHub API 오류:", error);
    }

    renderProjects();
};


// ========================================
// 10. 문의 양식 입력 검증
// ========================================

const formFields = ["name", "email", "message"];

const validateField = (fieldName, value) => {
    const trimmedValue = value.trim();

    if (fieldName === "name" && !trimmedValue) {
        return "이름을 입력해주세요.";
    }

    if (fieldName === "email") {
        if (!trimmedValue) {
            return "이메일을 입력해주세요.";
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(trimmedValue)) {
            return "올바른 이메일 형식을 입력해주세요.";
        }
    }

    if (fieldName === "message" && !trimmedValue) {
        return "메시지를 입력해주세요.";
    }

    return "";
};


// ========================================
// 11. 문의 양식 화면 렌더링
// ========================================

const renderForm = () => {
    formFields.forEach((fieldName) => {
        const field = document.querySelector(
            `#${fieldName}`
        );

        const errorElement = document.querySelector(
            `#${fieldName}-error`
        );

        const errorMessage =
            state.formErrors[fieldName] || "";

        errorElement.textContent = errorMessage;

        field.classList.toggle(
            "invalid",
            Boolean(errorMessage)
        );

        field.setAttribute(
            "aria-invalid",
            String(Boolean(errorMessage))
        );
    });

    formStatus.classList.remove("success", "error");

    if (state.formStatus === "success") {
        formStatus.textContent =
            "입력 검증이 완료되었습니다. 감사합니다! (실제 메시지는 전송되지 않습니다.)";

        formStatus.classList.add("success");

    } else if (state.formStatus === "error") {
        formStatus.textContent =
            "입력 내용을 다시 확인해주세요.";

        formStatus.classList.add("error");

    } else {
        formStatus.textContent = "";
    }
};


// ========================================
// 12. 문의 양식 이벤트
// ========================================

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    state.formErrors = {};

    formFields.forEach((fieldName) => {
        const field = document.querySelector(
            `#${fieldName}`
        );

        const errorMessage = validateField(
            fieldName,
            field.value
        );

        if (errorMessage) {
            state.formErrors[fieldName] = errorMessage;
        }
    });

    if (Object.keys(state.formErrors).length > 0) {
        state.formStatus = "error";
        renderForm();

        const firstError = Object.keys(
            state.formErrors
        )[0];

        document.querySelector(`#${firstError}`).focus();

        return;
    }

    state.formStatus = "success";

    contactForm.reset();

    renderForm();
});

formFields.forEach((fieldName) => {
    const field = document.querySelector(
        `#${fieldName}`
    );

    field.addEventListener("input", () => {
        if (state.formErrors[fieldName]) {
            const errorMessage = validateField(
                fieldName,
                field.value
            );

            if (errorMessage) {
                state.formErrors[fieldName] = errorMessage;
            } else {
                delete state.formErrors[fieldName];
            }
        }

        state.formStatus =
            Object.keys(state.formErrors).length > 0
                ? "error"
                : "";

        renderForm();
    });
});


// ========================================
// 13. 애플리케이션 초기 실행
// ========================================

const initializeApp = () => {
    initializeTheme();
    renderMenu();
    handleScroll();
    initializeReveal();
    fetchProjects();

    console.log("DOYU Portfolio 초기화 완료");
};

initializeApp();
