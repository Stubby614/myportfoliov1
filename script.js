function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

document.addEventListener("DOMContentLoaded", () => {
    const desktopToggle = document.getElementById("theme-toggle");
    const mobileToggle = document.getElementById("theme-toggle-mobile");

    function getTheme() {
        return document.documentElement.getAttribute("data-theme") || "light";
    }

    function setTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }

    function toggleTheme() {
        const currentTheme = getTheme();
        const newTheme = currentTheme === "dark" ? "light" : "dark";
        setTheme(newTheme);
    }

    if (desktopToggle) {
        desktopToggle.addEventListener("click", toggleTheme);
    }
    if (mobileToggle) {
        mobileToggle.addEventListener("click", toggleTheme);
    }

    // Internationalization (i18n) Translations
    const translations = {
        en: {
            nav_home: "Home",
            nav_about: "About Me",
            nav_experience: "Experience",
            nav_projects: "Projects",
            nav_contact: "Contact",

            hero_hello: "Hello, I'm",
            hero_subtitle: "A Software Engineer",
            btn_resume: "View Resume",
            btn_contact: "Contact Me!",

            about_intro: "Get to know more",
            about_title: "About Me",
            about_exp_title: "Experience",
            about_exp_desc: "1.5+ years<br />Programming Experience",
            about_edu_title: "Education",
            about_edu_desc: "B.Sc Bachelors Degree<br />Chung Yuan Christian University",
            about_bio: "I am Kevin Ko, a programmer who loves to learn and use new technologies. Currently exploring frontend development and building my initial portfolio. Looking forward to building applications that fulfill real-world needs.",

            exp_intro: "Explore My",
            exp_title: "Experience",
            exp_ai_title: "AI & Vision",
            exp_backend_title: "Backend & Data",
            exp_database_title: "Databases",
            exp_cloud_title: "Cloud & DevOps",
            exp_frontend_title: "Frontend & Test",
            level_beginner: "Beginner",
            level_intermediate: "Intermediate",

            proj_intro: "Browse My Recent",
            proj_title: "Projects",
            proj_seer_title: "SEER - Annotation Automation",
            proj_seer_desc: "An AI-powered image annotation and active learning platform based on SAM and YOLO-World, offering dual-end collaboration via Web and LINE.",
            proj_btn_website: "Website",

            contact_intro: "Get in Touch",
            contact_title: "Contact Me",

            modal_title: "Resume / CV",
            modal_download: "Download",
            modal_open: "Open in Tab",

            footer_copyright: "Copyright &#169; 2025 Kevin Ko. No Rights Reserved"
        },
        zh: {
            nav_home: "首頁",
            nav_about: "關於我",
            nav_experience: "專業經歷",
            nav_projects: "專案作品",
            nav_contact: "聯絡我",

            hero_hello: "你好，我是",
            hero_subtitle: "資工系學生 / 軟體開發者",
            btn_resume: "查看履歷",
            btn_contact: "聯絡我！",

            about_intro: "更進一步認識我",
            about_title: "關於我",
            about_exp_title: "開發經驗",
            about_exp_desc: "1.5+ 年<br />程式設計與開發經驗",
            about_edu_title: "學歷背景",
            about_edu_desc: "學士學位<br />中原大學 資訊工程學系",
            about_bio: "我是 Kevin Ko，熱愛學習並嘗試新技術的開發者。目前正在積極精進前端技術與全端開發，期待打造出能夠真正滿足大眾需求的優質應用與系統。",

            exp_intro: "技能與技術棧",
            exp_title: "專業技能",
            exp_ai_title: "AI 與電腦視覺",
            exp_backend_title: "後端與資料工程",
            exp_database_title: "資料庫技術",
            exp_cloud_title: "雲端與維運工具",
            exp_frontend_title: "前端與自動化",
            level_beginner: "入門",
            level_intermediate: "中階",

            proj_intro: "近期代表作品",
            proj_title: "專案作品",
            proj_seer_title: "SEER - 智慧影像標註平台",
            proj_seer_desc: "基於 SAM 與 YOLO-World 的 AI 影像標註與主動學習平台，提供 Web 與 LINE 雙端協作服務。",
            proj_btn_website: "前往網站",

            contact_intro: "保持聯繫",
            contact_title: "聯絡我",

            modal_title: "履歷 / 簡歷",
            modal_download: "下載檔案",
            modal_open: "新分頁開啟",

            footer_copyright: "Copyright &#169; 2025 Kevin Ko. No Rights Reserved"
        }
    };

    const langToggle = document.getElementById("lang-toggle");
    const langToggleMobile = document.getElementById("lang-toggle-mobile");

    function getLanguage() {
        return localStorage.getItem("language") || "en";
    }

    function setLanguage(lang) {
        const targetLang = translations[lang] ? lang : "en";
        document.documentElement.setAttribute("lang", targetLang === "zh" ? "zh-TW" : "en");
        localStorage.setItem("language", targetLang);

        // Update all data-i18n elements
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (translations[targetLang] && translations[targetLang][key] !== undefined) {
                el.innerHTML = translations[targetLang][key];
            }
        });

        // Update toggle buttons label
        const nextLangText = targetLang === "zh" ? "EN" : "中文";
        if (langToggle) langToggle.textContent = nextLangText;
        if (langToggleMobile) langToggleMobile.textContent = nextLangText;

        // Synchronize resume modal language
        setResumeLanguage(targetLang);
    }

    function toggleLanguage() {
        const current = getLanguage();
        const next = current === "zh" ? "en" : "zh";
        setLanguage(next);
    }

    if (langToggle) {
        langToggle.addEventListener("click", toggleLanguage);
    }
    if (langToggleMobile) {
        langToggleMobile.addEventListener("click", toggleLanguage);
    }

    // Resume Modal Logic
    const resumeModal = document.getElementById("resume-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const langTabs = document.querySelectorAll(".lang-tab");
    const resumeIframe = document.getElementById("resume-iframe");
    const resumeDownloadBtn = document.getElementById("resume-download-btn");
    const resumeOpenBtn = document.getElementById("resume-open-btn");

    const resumeData = {
        en: {
            file: "./assets/MY_ENGLISH_CV-1.pdf",
            downloadName: "Kevin_Ko_Resume_EN.pdf"
        },
        zh: {
            file: "./assets/resume.pdf",
            downloadName: "Kevin_Ko_Resume_ZH.pdf"
        }
    };

    let currentLang = "en";

    function setResumeLanguage(lang) {
        if (!resumeData[lang]) return;
        currentLang = lang;

        // Update active tab button
        langTabs.forEach(tab => {
            if (tab.getAttribute("data-lang") === lang) {
                tab.classList.add("active");
            } else {
                tab.classList.remove("active");
            }
        });

        // Update iframe and action buttons
        const data = resumeData[lang];
        if (resumeIframe) {
            resumeIframe.src = data.file;
        }
        if (resumeDownloadBtn) {
            resumeDownloadBtn.href = data.file;
            resumeDownloadBtn.download = data.downloadName;
        }
        if (resumeOpenBtn) {
            resumeOpenBtn.href = data.file;
        }
    }

    window.openResumeModal = function () {
        if (!resumeModal) return;
        resumeModal.classList.add("active");
        resumeModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    };

    window.closeResumeModal = function () {
        if (!resumeModal) return;
        resumeModal.classList.remove("active");
        resumeModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    };

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", window.closeResumeModal);
    }

    if (resumeModal) {
        // Close on clicking backdrop outside modal-container
        resumeModal.addEventListener("click", (e) => {
            if (e.target === resumeModal) {
                window.closeResumeModal();
            }
        });
    }

    // Language tab click handlers
    langTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const lang = tab.getAttribute("data-lang");
            setResumeLanguage(lang);
        });
    });

    // Close on Escape key
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && resumeModal && resumeModal.classList.contains("active")) {
            window.closeResumeModal();
        }
    });

    // Initialize Language
    setLanguage(getLanguage());
});