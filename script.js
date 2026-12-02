const button = document.querySelector(".exclang");

const aboutText = document.querySelector(".jore");

let currentLang = "ja";

button.addEventListener("click", () => {
    if (currentLang === "ja") {
        //1　今が日本語の時にやること
        aboutText.textContent = "My name is Mizusch.";
        currentLang = "en";
    } else {
        //2　それ以外(今が英語)の時にやること
        aboutText.textContent = "私の名前はMizuschです";
        currentLang = "ja";
    }
});