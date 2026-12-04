const button = document.querySelector(".exclang");

const translatables = document.querySelectorAll("[data-en]");

let currentLang = "ja";

button.addEventListener("click", () => {
    if (currentLang === "ja") {
        // 英語にする
        translatables.forEach((element) => {
            element.textContent = element.dataset.en;
        });
        currentLang = "en";
    } else {
        // 日本語にする
        translatables.forEach((element) => {
            element.textContent = element.dataset.ja;
        });
        currentLang = "ja";
    }
});
