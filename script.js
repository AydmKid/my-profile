/* ==========================================================
   Ali Yousef — Portfolio interactions
   ========================================================== */
(function () {
    "use strict";

    var root = document.documentElement;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(pointer: fine)").matches;

    /* ---------- Language ---------- */
    var roles = {
        en: ["Odoo ERP Developer", "IT Administrator", "Odoo 18 & Odoo.sh Specialist", "Integration & Automation Builder"],
        ar: ["مطوّر أنظمة Odoo ERP", "مسؤول تقنية معلومات", "متخصص Odoo 18 و Odoo.sh", "خبير التكامل والأتمتة"]
    };
    var titles = {
        en: "Ali Yousef | Odoo ERP Developer & IT Administrator",
        ar: "علي يوسف | مطوّر أنظمة Odoo ERP ومسؤول تقنية معلومات"
    };
    var heroCv = document.getElementById("heroCv");

    function setLang(lang) {
        root.lang = lang;
        root.dir = lang === "ar" ? "rtl" : "ltr";
        document.title = titles[lang];
        if (heroCv) {
            var href = lang === "ar" ? heroCv.dataset.cvAr : heroCv.dataset.cvEn;
            heroCv.setAttribute("href", href);
            heroCv.setAttribute("download", lang === "ar" ? "Ali-Yousef-CV-AR.pdf" : "Ali-Yousef-CV-EN.pdf");
        }
        try { localStorage.setItem("lang", lang); } catch (e) {}
        restartTyping();
    }
    document.getElementById("langToggle").addEventListener("click", function () {
        setLang(root.lang === "ar" ? "en" : "ar");
    });

    /* ---------- Typing effect ---------- */
    var typedEl = document.getElementById("typed");
    var typeTimer = null;
    function restartTyping() {
        clearTimeout(typeTimer);
        var list = roles[root.lang] || roles.en;
        if (reduceMotion) { typedEl.textContent = list[0]; return; }
        var i = 0, j = 0, deleting = false;
        typedEl.textContent = "";
        (function tick() {
            var word = list[i];
            j += deleting ? -1 : 1;
            typedEl.textContent = word.slice(0, j);
            var delay = deleting ? 38 : 75;
            if (!deleting && j === word.length) { deleting = true; delay = 1800; }
            else if (deleting && j === 0) { deleting = false; i = (i + 1) % list.length; delay = 350; }
            typeTimer = setTimeout(tick, delay);
        })();
    }

    /* ---------- Nav: scrolled state, progress, active link ---------- */
    var nav = document.getElementById("nav");
    var progress = document.querySelector(".scroll-progress");
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var fill = document.getElementById("timelineFill");
    var timeline = document.getElementById("timeline");
    var ticking = false;

    function onScroll() {
        var y = window.scrollY;
        var h = document.documentElement.scrollHeight - window.innerHeight;
        nav.classList.toggle("scrolled", y > 30);
        progress.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";

        var current = -1;
        sections.forEach(function (s, idx) { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.35) current = idx; });
        links.forEach(function (a, idx) { a.classList.toggle("active", idx === current); });

        if (timeline && fill) {
            var r = timeline.getBoundingClientRect();
            var p = (window.innerHeight * 0.65 - r.top) / r.height;
            fill.style.height = Math.max(0, Math.min(1, p)) * 100 + "%";
        }
        ticking = false;
    }
    window.addEventListener("scroll", function () {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });

    /* ---------- Mobile menu ---------- */
    var menuBtn = document.getElementById("menuToggle");
    var navPanel = document.querySelector(".nav nav");
    function closeMenu() { menuBtn.classList.remove("open"); navPanel.classList.remove("open"); nav.classList.remove("menu-open"); menuBtn.setAttribute("aria-expanded", "false"); }
    menuBtn.addEventListener("click", function () {
        var open = !navPanel.classList.contains("open");
        menuBtn.classList.toggle("open", open);
        navPanel.classList.toggle("open", open);
        nav.classList.toggle("menu-open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
    });
    links.forEach(function (a) { a.addEventListener("click", closeMenu); });

    /* ---------- Reveal on scroll + counters ---------- */
    function animateCounter(el) {
        var target = parseInt(el.dataset.target, 10) || 0;
        if (reduceMotion) { el.textContent = target; return; }
        var start = null, dur = 1400;
        el.textContent = "0";
        function step(ts) {
            if (!start) start = ts;
            var t = Math.min(1, (ts - start) / dur);
            el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    }
    var revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                e.target.classList.add("in");
                e.target.querySelectorAll(".counter").forEach(animateCounter);
                io.unobserve(e.target);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add("in"); });
    }

    /* ---------- Card spotlight + tilt ---------- */
    if (finePointer && !reduceMotion) {
        document.querySelectorAll(".card-glow").forEach(function (card) {
            card.addEventListener("pointermove", function (e) {
                var r = card.getBoundingClientRect();
                card.style.setProperty("--mx", (e.clientX - r.left) + "px");
                card.style.setProperty("--my", (e.clientY - r.top) + "px");
            });
        });
        document.querySelectorAll(".tilt").forEach(function (el) {
            var max = el.classList.contains("photo-wrap") ? 10 : 7;
            el.addEventListener("pointermove", function (e) {
                var r = el.getBoundingClientRect();
                var x = (e.clientX - r.left) / r.width - 0.5;
                var y = (e.clientY - r.top) / r.height - 0.5;
                el.style.transition = "transform .12s ease-out, border-color .35s";
                el.style.transform = "perspective(900px) rotateX(" + (-y * max) + "deg) rotateY(" + (x * max) + "deg) translateY(-4px)";
            });
            el.addEventListener("pointerleave", function () {
                el.style.transition = "transform .6s cubic-bezier(.2,.8,.2,1), border-color .35s";
                el.style.transform = "";
            });
        });

        /* Magnetic buttons */
        document.querySelectorAll(".magnetic").forEach(function (btn) {
            btn.addEventListener("pointermove", function (e) {
                var r = btn.getBoundingClientRect();
                var x = e.clientX - r.left - r.width / 2;
                var y = e.clientY - r.top - r.height / 2;
                btn.style.transform = "translate(" + x * 0.22 + "px," + y * 0.3 + "px)";
            });
            btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
        });

        /* Cursor glow */
        var glow = document.querySelector(".cursor-glow");
        var gx = 0, gy = 0, tx = 0, ty = 0;
        window.addEventListener("pointermove", function (e) { tx = e.clientX; ty = e.clientY; }, { passive: true });
        (function loop() {
            gx += (tx - gx) * 0.12; gy += (ty - gy) * 0.12;
            glow.style.transform = "translate(" + (gx - 260) + "px," + (gy - 260) + "px)";
            requestAnimationFrame(loop);
        })();
    }

    /* ---------- Hero particle network ---------- */
    var canvas = document.getElementById("particles");
    if (canvas && !reduceMotion) {
        var ctx = canvas.getContext("2d");
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var W = 0, H = 0, pts = [], mouse = { x: -9999, y: -9999 }, running = true;

        function resize() {
            var r = canvas.getBoundingClientRect();
            W = r.width; H = r.height;
            canvas.width = W * dpr; canvas.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var n = Math.round(Math.min(90, (W * H) / 16000));
            pts = [];
            for (var k = 0; k < n; k++) {
                pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6 });
            }
        }
        canvas.parentElement.addEventListener("pointermove", function (e) {
            var r = canvas.getBoundingClientRect();
            mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
        });
        canvas.parentElement.addEventListener("pointerleave", function () { mouse.x = mouse.y = -9999; });

        function draw() {
            if (!running) return;
            ctx.clearRect(0, 0, W, H);
            for (var a = 0; a < pts.length; a++) {
                var p = pts[a];
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;
                var dxm = p.x - mouse.x, dym = p.y - mouse.y, dm = Math.sqrt(dxm * dxm + dym * dym);
                if (dm < 120) { p.x += dxm / dm * 1.2; p.y += dym / dm * 1.2; }
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(223,255,39,0.7)"; ctx.fill();
                for (var b = a + 1; b < pts.length; b++) {
                    var q = pts[b], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
                    if (d < 15000) {
                        ctx.strokeStyle = "rgba(61,245,196," + (0.16 * (1 - d / 15000)) + ")";
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        }
        resize(); draw();
        window.addEventListener("resize", resize);
        // Pause when hero is off screen
        if ("IntersectionObserver" in window) {
            new IntersectionObserver(function (en) {
                var vis = en[0].isIntersecting;
                if (vis && !running) { running = true; draw(); } else if (!vis) { running = false; }
            }).observe(canvas);
        }
    }

    /* ---------- Init ---------- */
    document.getElementById("year").textContent = new Date().getFullYear();
    setLang(root.lang === "ar" ? "ar" : "en");
    onScroll();
})();
