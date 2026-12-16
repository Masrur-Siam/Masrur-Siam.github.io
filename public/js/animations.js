document.addEventListener("DOMContentLoaded", function () {
    // 1. Typewriter effect on Hero
    const tw = document.getElementById("hero-typewriter");
    if (tw) {
        const phrases = [
            "Full Stack Software Engineer",
            "Founder @ OmniTech.bond",
            "SaaS & Multi-Tenant Architect",
            "AI Automation & FFmpeg Systems",
            "WebRTC & 3D WebGL Developer",
            "CSE Undergraduate @ GUB"
        ];
        let pIdx = 0, cIdx = 0, deleting = false;
        function tick() {
            const current = phrases[pIdx];
            tw.textContent = deleting ? current.slice(0, cIdx--) : current.slice(0, cIdx++);
            if (!deleting && cIdx > current.length) {
                deleting = true;
                setTimeout(tick, 1400);
                return;
            }
            if (deleting && cIdx < 0) {
                deleting = false;
                pIdx = (pIdx + 1) % phrases.length;
                cIdx = 0;
            }
            setTimeout(tick, deleting ? 35 : 65);
        }
        tick();
    }

    // 2. Scroll Reveal Observer
    const items = document.querySelectorAll(".reveal-item");
    if ("IntersectionObserver" in window && items.length) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        items.forEach((el) => io.observe(el));
    } else {
        items.forEach((el) => el.classList.add("is-visible"));
    }
});
