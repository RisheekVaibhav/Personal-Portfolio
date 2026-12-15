const root = document.documentElement;
const cord = document.getElementById("cord");
const tg = document.getElementById("tg");

if (tg && cord) {
    tg.onclick = () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        cord.classList.add("pull");
        setTimeout(() => cord.classList.remove("pull"), 220);
    };
}
