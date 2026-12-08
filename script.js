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
    currentTheme = "white";
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
}

applyTheme(currentTheme);

themeButton.addEventListener("click", () => {
    if (currentTheme === "white") {
        currentTheme = "dark";
    } else {
        currentTheme = "white";
    }
    applyTheme(currentTheme);
    localStorage.setItem("my-homepage-theme", currentTheme);
});
