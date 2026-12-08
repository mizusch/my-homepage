const button = document.querySelector(".exclang");

const translatables = document.querySelectorAll("[data-en]");

let currentLang = "ja";

function applyLang(lang) {
    translatables.forEach((element) => {
        element.textContent = element.dataset[lang];
    });
}

button.addEventListener("click", () => {
    if (currentLang === "ja") {
        // 英語にする
        applyLang("en");
        currentLang = "en";
    } else {
        // 日本語にする
        applyLang("ja")
        currentLang = "ja";
    }
});
