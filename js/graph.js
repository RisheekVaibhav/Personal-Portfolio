(function () {
    "use strict";

    var P = window.PORTFOLIO_PROJECTS || [];
    var svg = document.querySelector("#gs");
    if (!svg || !P.length) return;

    var N = [], E = [], ix = {}, W = 640, H = 520;

    function node(id, t) {
        if (!(id in ix)) {
            ix[id] = N.length;
            N.push({ id: id, t: t, d: 0 });
        }
        return N[ix[id]];
    }

    P.forEach(function (p) {
        node(p[0], "p");
        p[2].forEach(function (s) {
            node(s, "s");
            E.push([ix[p[0]], ix[s]]);
            N[ix[p[0]]].d++;
            N[ix[s]].d++;
        });
    });

    N.forEach(function (n, i) {
        var a = (i / N.length) * 6.283;
        n.x = W / 2 + Math.cos(a) * 240;
        n.y = H / 2 + Math.sin(a) * 195;
        n.vx = n.vy = 0;
        n.r = n.t === "p" ? 11 : 5 + n.d * 2.5;
    });

    var drag = -1, hov = -1, raf = 0;

    function step(cool) {
        for (var i = 0; i < N.length; i++) {
            for (var j = i + 1; j < N.length; j++) {
                var a = N[i], b = N[j];
                var dx = b.x - a.x, dy = b.y - a.y;
                var d2 = dx * dx + dy * dy + 0.1;
                var d = Math.sqrt(d2);
                var f = (4800 * cool) / d2;
                a.vx -= (dx / d) * f; a.vy -= (dy / d) * f;
                b.vx += (dx / d) * f; b.vy += (dy / d) * f;
            }
        }

        E.forEach(function (e) {
            var a = N[e[0]], b = N[e[1]];
            var dx = b.x - a.x, dy = b.y - a.y;
            var d = Math.sqrt(dx * dx + dy * dy) + 0.1;
            var f = (d - 120) * 0.038;
            a.vx += (dx / d) * f; a.vy += (dy / d) * f;
            b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
        });

        var eSum = 0;
        N.forEach(function (n, i) {
            if (i === drag) {
                n.vx = n.vy = 0;
                return;
            }
            n.vx += (W / 2 - n.x) * 0.004;
            n.vy += (H / 2 - n.y) * 0.004;
            n.vx *= 0.82;
            n.vy *= 0.82;
            n.x = Math.min(W - 56, Math.max(56, n.x + n.vx));
            n.y = Math.min(H - 34, Math.max(28, n.y + n.vy));
            eSum += n.vx * n.vx + n.vy * n.vy;
        });
        return eSum;
    }

    for (var it = 0; it < 400; it++) step(1 - it / 500);

    var NS = "http://www.w3.org/2000/svg";
    var box = svg.parentElement;

    function el(t, at, par) {
        var e = document.createElementNS(NS, t);
        for (var k in at) e.setAttribute(k, at[k]);
        (par || svg).appendChild(e);
        return e;
    }

    var L = E.map(function () { return el("line", {}); });
    var G = N.map(function (n) {
        var g = el("g", { "class": "gn " + n.t, tabindex: 0 });
        el("circle", { cx: 0, cy: 0, r: n.r }, g);
        var t = el("text", { x: 0, y: n.r + 15 }, g);
        t.textContent = n.id;
        return g;
    });

    function draw() {
        E.forEach(function (e, j) {
            var a = N[e[0]], b = N[e[1]], l = L[j];
            l.setAttribute("x1", a.x); l.setAttribute("y1", a.y);
            l.setAttribute("x2", b.x); l.setAttribute("y2", b.y);
        });
        N.forEach(function (n, i) {
            G[i].setAttribute("transform", "translate(" + n.x.toFixed(2) + "," + n.y.toFixed(2) + ")");
        });
    }

    draw();

    function tick() {
        var e = step(1);
        draw();
        if (drag >= 0 || e > 0.02) raf = requestAnimationFrame(tick);
        else raf = 0;
    }

    function wake() {
        if (!raf) raf = requestAnimationFrame(tick);
    }

    function svgPt(ev) {
        var pt = svg.createSVGPoint();
        pt.x = ev.clientX;
        pt.y = ev.clientY;
        var ctm = svg.getScreenCTM();
        return ctm ? pt.matrixTransform(ctm.inverse()) : { x: W / 2, y: H / 2 };
    }

    function focusN(i) {
        var nb = {};
        nb[i] = 1;
        E.forEach(function (e) {
            if (e[0] === i) nb[e[1]] = 1;
            if (e[1] === i) nb[e[0]] = 1;
        });
        G.forEach(function (g, j) { g.classList.toggle("dim", !nb[j]); });
        L.forEach(function (l, j) { l.style.opacity = (E[j][0] === i || E[j][1] === i) ? 1 : 0.08; });
    }

    function clear() {
        if (drag >= 0) return;
        G.forEach(function (g) { g.classList.remove("dim"); });
        L.forEach(function (l) { l.style.opacity = ""; });
    }

    G.forEach(function (g, i) {
        g.onmouseenter = function () { hov = i; if (drag < 0) focusN(i); };
        g.onfocus = function () { focusN(i); };
        g.onmouseleave = function () { if (hov === i) hov = -1; clear(); };
        g.onblur = clear;
        g.onpointerdown = function (ev) {
            if (ev.button && ev.button !== 0) return;
            ev.preventDefault();
            drag = i;
            box.classList.add("dragging");
            focusN(i);
            var p = svgPt(ev);
            N[i].x = Math.min(W - 30, Math.max(30, p.x));
            N[i].y = Math.min(H - 30, Math.max(24, p.y));
            draw();
            wake();
        };
    });

    window.addEventListener("pointermove", function (ev) {
        if (drag < 0) return;
        var p = svgPt(ev);
        N[drag].x = Math.min(W - 30, Math.max(30, p.x));
        N[drag].y = Math.min(H - 30, Math.max(24, p.y));
        draw();
        wake();
    });

    function endDrag() {
        if (drag < 0) return;
        drag = -1;
        box.classList.remove("dragging");
        if (hov >= 0) focusN(hov); else clear();
        wake();
    }

    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    svg.onmouseleave = function () { hov = -1; clear(); };
})();
