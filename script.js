const button = document.querySelector(".exclang");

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

button.addEventListener("click", () => {
    if (currentLang === "ja") {
        // 英語にする
        applyLang("en");
        currentLang = "en";
    } else {
        // 日本語にする
        applyLang("ja");
        currentLang = "ja";
    }
    localStorage.setItem("my-homepage-lang", currentLang);
});
