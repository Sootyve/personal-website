(function () {
    const FADE_DURATION = 260;
    const topicLinks = document.querySelectorAll("nav a.topic-link");
    const aboutLink = document.querySelector('nav a[href="#about"]');
    const aboutSection = document.getElementById("about");
    const aboutHeading = document.getElementById("aboutHeading");
    const aboutText = document.getElementById("about-text");
    const panels = document.querySelectorAll(".topic-panel:not(#about)");

    const introContent = {
        default: {
            heading: "About My Technology Interests",
            text: "Technology plays an essential role in modern business operations. My professional interests focus on cybersecurity, cloud infrastructure, and web development. These fields help organizations protect information, improve computing efficiency, and develop innovative digital services."
        },
        cybersecurity: {
            heading: "About My Cybersecurity Focus",
            text: "Protecting networks, accounts, and critical systems starts with spotting anomalies early and responding methodically. I'm drawn to how threat detection, traffic analysis, and defensive security work together in real environments."
        },
        cloud: {
            heading: "About My Cloud Infrastructure Focus",
            text: "Scalable infrastructure relies on virtualized resources, cloud platforms, and reliable architecture. I'm interested in how organizations balance performance, flexibility, and cost across cloud environments."
        },
        webdevelopment: {
            heading: "About My Web Development Focus",
            text: "Clean front-end structure paired with solid back-end and API integration turns ideas into responsive web apps. I enjoy building practical, interactive interfaces and connecting systems smoothly."
        }
    };

    let currentId = "cybersecurity";
    let transitionTimer = null;

    function applyIntroContent(key) {
        const entry = introContent[key] || introContent.default;
        if (aboutHeading) aboutHeading.textContent = entry.heading;
        if (aboutText) aboutText.textContent = entry.text;
    }

    function syncNavState(activeId) {
        topicLinks.forEach((link) => {
            const targetId = link.getAttribute("href").slice(1);
            const isSelected = targetId === activeId;
            link.classList.toggle("is-selected", isSelected);
            link.setAttribute("aria-current", isSelected ? "true" : "false");
        });
    }

    function showElement(el, delay = 0) {
        if (!el) return;
        el.hidden = false;
        setTimeout(() => {
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    el.classList.add("is-visible");
                });
            });
        }, delay);
    }

    function hideElement(el, done) {
        if (!el) {
            if (done) done();
            return;
        }
        el.classList.remove("is-visible");
        clearTimeout(transitionTimer);
        transitionTimer = setTimeout(() => {
            el.hidden = true;
            if (done) done();
        }, FADE_DURATION);
    }

    syncNavState(currentId);
    applyIntroContent(currentId);

    topicLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const targetId = link.getAttribute("href").slice(1);
            const targetPanel = document.getElementById(targetId);
            if (!targetPanel) return;

            const visibleCount = Array.from(panels).filter((p) => !p.hidden).length;
            if (currentId === targetId && !targetPanel.hidden && visibleCount === 1) {
                return;
            }

            clearTimeout(transitionTimer);

            const previousPanel = currentId ? document.getElementById(currentId) : null;
            currentId = targetId;
            syncNavState(targetId);

            panels.forEach((p) => {
                if (p !== targetPanel && p !== previousPanel) {
                    p.classList.remove("is-visible");
                    p.hidden = true;
                }
            });

            // Fade out about copy + previous card, then swap both and fade back in
            if (aboutSection) {
                aboutSection.classList.remove("is-visible");
            }

            if (previousPanel && previousPanel !== targetPanel && !previousPanel.hidden) {
                hideElement(previousPanel, () => {
                    applyIntroContent(targetId);
                    showElement(aboutSection);
                    showElement(targetPanel);
                });
            } else {
                setTimeout(() => {
                    applyIntroContent(targetId);
                    showElement(aboutSection);
                    showElement(targetPanel);
                }, FADE_DURATION);
            }
        });
    });

    if (aboutLink) {
        aboutLink.addEventListener("click", () => {
            clearTimeout(transitionTimer);
            currentId = null;
            syncNavState(null);

            if (aboutSection) {
                aboutSection.classList.remove("is-visible");
            }

            setTimeout(() => {
                applyIntroContent("default");
                showElement(aboutSection);
                panels.forEach((panel, index) => {
                    showElement(panel, (index + 1) * 80);
                });
            }, FADE_DURATION);
        });
    }
})();