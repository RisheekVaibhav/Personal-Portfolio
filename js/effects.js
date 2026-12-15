const lis = [...document.querySelectorAll("#tl > li")];
const num = document.getElementById("num");
const dt = document.getElementById("dt");

if (lis.length && num && dt) {
    const so = new IntersectionObserver((entries) => {
        for (const e of entries) {
            if (!e.isIntersecting) continue;
            lis.forEach((l) => l.classList.toggle("on", l === e.target));
            num.textContent = "0" + (lis.indexOf(e.target) + 1);
            dt.textContent = e.target.dataset.d;
            num.classList.remove("tick");
            void num.offsetWidth;
            num.classList.add("tick");
        }
    }, { rootMargin: "-40% 0px -50% 0px" });

    lis.forEach((l) => so.observe(l));
    lis[0].classList.add("on");
}

const navLinks = document.querySelectorAll("nav a.l, .drawer-links a.l");
const secObserver = new IntersectionObserver((entries) => {
    for (const e of entries) {
        if (!e.isIntersecting) continue;
        navLinks.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === "#" + e.target.id));
    }
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("section").forEach((s) => secObserver.observe(s));

let bugsSquashed = 0;
const bug = document.getElementById("bug");
const bc = document.getElementById("bc");

if (bug && bc) {
    const bounds = () => ({
        minX: Math.round(window.innerWidth * 0.2),
        maxX: Math.max(Math.round(window.innerWidth * 0.2) + 80, Math.round(window.innerWidth * 0.8) - 44),
        minY: Math.round(window.innerHeight * 0.55),
        maxY: Math.max(Math.round(window.innerHeight * 0.55) + 60, window.innerHeight - 76)
    });

    const SPEED = 0.65;
    let b = bounds();
    let bx = 0;
    let by = 0;
    let vx = 0;
    let vy = 0;
    let squashing = false;

    const placeBug = () => {
        const flip = vx < 0 ? " scaleX(-1)" : "";
        bug.style.transform = `translate(${bx.toFixed(1)}px, ${by.toFixed(1)}px)${flip}`;
    };

    const spawnBug = () => {
        b = bounds();
        bx = b.minX + Math.random() * (b.maxX - b.minX);
        by = b.minY + Math.random() * (b.maxY - b.minY);
        const a = Math.random() * Math.PI * 2;
        vx = Math.cos(a) * SPEED;
        vy = Math.sin(a) * SPEED;
        placeBug();
    };

    const roam = () => {
        if (!squashing) {
            b = bounds();
            bx += vx;
            by += vy;
            if (bx <= b.minX || bx >= b.maxX) {
                vx = -vx;
                bx = Math.min(b.maxX, Math.max(b.minX, bx));
            }
            if (by <= b.minY || by >= b.maxY) {
                vy = -vy;
                by = Math.min(b.maxY, Math.max(b.minY, by));
            }
            if (Math.random() < 0.015) {
                vx += (Math.random() - 0.5) * 0.25;
                vy += (Math.random() - 0.5) * 0.25;
                const spd = Math.hypot(vx, vy) || 1;
                vx = (vx / spd) * SPEED;
                vy = (vy / spd) * SPEED;
            }
            placeBug();
        }
        requestAnimationFrame(roam);
    };

    spawnBug();
    requestAnimationFrame(roam);

    bug.onclick = () => {
        if (squashing) return;
        bugsSquashed++;
        bc.textContent = bugsSquashed;
        squashing = true;
        bug.classList.remove("squashed");
        void bug.offsetWidth;
        bug.classList.add("squashed");
        setTimeout(() => {
            squashing = false;
            bug.classList.remove("squashed");
            spawnBug();
        }, 380);
    };
}

const menuBtn = document.getElementById("menu-btn");
const drawer = document.getElementById("mobile-drawer");
const drawerClose = document.getElementById("drawer-close");
const drawerBackdrop = document.getElementById("drawer-backdrop");

if (menuBtn && drawer && drawerBackdrop) {
    const openDrawer = () => {
        drawerBackdrop.hidden = false;
        requestAnimationFrame(() => drawerBackdrop.classList.add("open"));
        drawer.classList.add("open");
        drawer.setAttribute("aria-hidden", "false");
        menuBtn.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    };

    const closeDrawer = () => {
        drawer.classList.remove("open");
        drawerBackdrop.classList.remove("open");
        drawer.setAttribute("aria-hidden", "true");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
        setTimeout(() => {
            if (!drawer.classList.contains("open")) drawerBackdrop.hidden = true;
        }, 220);
    };

    menuBtn.onclick = () => (drawer.classList.contains("open") ? closeDrawer() : openDrawer());
    if (drawerClose) drawerClose.onclick = closeDrawer;
    drawerBackdrop.onclick = closeDrawer;
    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeDrawer));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("open")) {
            closeDrawer();
            menuBtn.focus();
        }
    });
    window.addEventListener("resize", () => {
        if (window.innerWidth > 720 && drawer.classList.contains("open")) closeDrawer();
    });
}
