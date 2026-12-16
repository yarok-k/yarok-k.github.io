(() => {
    const LINE_ID = "scroll-loadline";

    function getOrCreateLine() {
        let line = document.getElementById(LINE_ID);
        if (!line) {
            line = document.createElement("div");
            line.id = LINE_ID;
            line.setAttribute("role", "progressbar");
            line.setAttribute("aria-valuemin", "0");
            line.setAttribute("aria-valuemax", "100");
            line.setAttribute("aria-valuenow", "0");
            document.body.prepend(line);
        }
        return line;
    }

    function updateLoadline(line) {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll =
            document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress =
            maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

        line.style.width = `${progress}%`;
        line.setAttribute("aria-valuenow", String(Math.round(progress)));
    }

    function init() {
        const line = getOrCreateLine();
        let scheduled = false;

        const onScrollOrResize = () => {
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                updateLoadline(line);
                scheduled = false;
            });
        };

        updateLoadline(line);
        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
        init();
    }
})();
