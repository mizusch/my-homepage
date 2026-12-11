const savedTheme = localStorage.getItem("my-homepage-theme");
if (savedTheme === "dark") {
    document.documentElement.dataset.theme = "dark";
}