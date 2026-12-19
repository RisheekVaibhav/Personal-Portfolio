const root = document.documentElement;
const cord = document.getElementById("cord");
const tg = document.getElementById("tg");

if (tg && cord) {
    tg.onclick = () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try { localStorage.setItem("theme", next); } catch (e) { }
        cord.classList.add("pull");
        setTimeout(() => cord.classList.remove("pull"), 220);
    };
}
