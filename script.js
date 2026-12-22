const langSelect = document.querySelector(".lang-select");

const translatables = document.querySelectorAll("[data-en]");

let currentLang = localStorage.getItem("my-homepage-lang");
if (currentLang === null) {
    currentLang = "ja";
}

function applyLang(lang) {
    translatables.forEach((element) => {
        element.textContent = element.dataset[lang];
    });
    document.documentElement.lang = lang;
}

applyLang(currentLang);
langSelect.value = currentLang;

langSelect.addEventListener("change", () => {
    currentLang = langSelect.value;
    applyLang(currentLang);
    localStorage.setItem("my-homepage-lang", currentLang);
});


const themeButton = document.querySelector(".dark-white");

let currentTheme = localStorage.getItem("my-homepage-theme");
if (currentTheme === null) {
    currentTheme = "light";
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute("aria-pressed", theme === "dark");
}

applyTheme(currentTheme);

themeButton.addEventListener("click", () => {
    if (currentTheme === "light") {
        currentTheme = "dark";
    } else {
        currentTheme = "light";
    }
    applyTheme(currentTheme);
    localStorage.setItem("my-homepage-theme", currentTheme);
});
