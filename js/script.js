/* =========================================================
   PATKOOL DIGITAL — DIGITAL WORKSTATION
   Main desktop interactions and application controls
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const $ = (selector, scope = document) =>
        scope.querySelector(selector);

    const $$ = (selector, scope = document) =>
        [...scope.querySelectorAll(selector)];

    let topZIndex = 100;
    const openWindows = new Set();

    /* -----------------------------------------------------
       STARTUP EXPERIENCE
    ----------------------------------------------------- */

    const startupScreen = $("#startup-screen");
    const startupStatus = $("#startup-status");
    const welcomeHeading = $("#welcome-heading");
    const welcomeMessage = $("#welcome-message");

    function startComputer() {
        if (!startupScreen) return;

        const alreadyBooted =
            sessionStorage.getItem("patkoolBooted") === "true";

        if (alreadyBooted) {
            startupScreen.classList.add("is-hidden");
            startupScreen.classList.add("hidden");
            return;
        }

        const messages = [
            "Initialising PATKOOL DIGITAL...",
            "Loading digital workspace...",
            "Preparing applications...",
            "Connecting your experience...",
            "Welcome to your workstation."
        ];

        let step = 0;

        const updateStartup = () => {
            if (startupStatus) {
                startupStatus.textContent = messages[step];
            }

            step++;

            if (step < messages.length) {
                setTimeout(updateStartup, 650);
            } else {
                setTimeout(() => {
                    if (welcomeHeading) {
                        welcomeHeading.textContent = "Welcome!";
                    }

                    if (welcomeMessage) {
                        welcomeMessage.textContent =
                            "Your digital workspace is ready.";
                    }

                    startupScreen.classList.add("is-hidden");
                    startupScreen.classList.add("hidden");

                    sessionStorage.setItem("patkoolBooted", "true");
                }, 800);
            }
        };

        updateStartup();
    }

    startComputer();

    /* -----------------------------------------------------
       CLOCK AND DATE
    ----------------------------------------------------- */

    const desktopClock = $("#desktop-clock");
    const desktopDate = $("#desktop-date");

    function updateClock() {
        const now = new Date();

        if (desktopClock) {
            desktopClock.textContent = now.toLocaleTimeString(
                "en-ZA",
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );
        }

        if (desktopDate) {
            desktopDate.textContent = now.toLocaleDateString(
                "en-ZA",
                {
                    weekday: "short",
                    day: "numeric",
                    month: "short"
                }
            );
        }
    }

    updateClock();
    setInterval(updateClock, 1000);

    /* -----------------------------------------------------
       APPLICATION WINDOW DISCOVERY
    ----------------------------------------------------- */

    function findWindow(appName) {
        if (!appName) return null;

        const name = appName.trim();

        const selectors = [
            `[data-app-window="${name}"]`,
            `[data-window="${name}"]`,
            `#${name}-window`,
            `#${name}-app`,
            `#${name}`
        ];

        for (const selector of selectors) {
            const found = $(selector);

            if (found && (
                found.classList.contains("app-window") ||
                found.hasAttribute("data-app-window") ||
                found.hasAttribute("data-window")
            )) {
                return found;
            }
        }

        return $$(".app-window").find(win => {
            const id = win.id.toLowerCase();
            const target = name.toLowerCase();

            return id === target ||
                id === `${target}-window` ||
                id === `${target}-app` ||
                win.dataset.appWindow === name;
        }) || null;
    }

    function getWindowName(win) {
        return win.dataset.appWindow ||
            win.dataset.window ||
            win.id.replace(/-window$|-app$/, "");
    }

    /* -----------------------------------------------------
       WINDOW FOCUS
    ----------------------------------------------------- */

    function focusWindow(win) {
        if (!win) return;

        topZIndex++;
        win.style.zIndex = topZIndex;

        $$(".app-window").forEach(item => {
            item.classList.toggle("window-focused", item === win);
        });
    }

    /* -----------------------------------------------------
       TASKBAR APPLICATION BUTTONS
    ----------------------------------------------------- */

    function updateTaskbar() {
        const container =
            $("#taskbar-open-apps") ||
            $(".taskbar-open-apps");

        if (!container) return;

        container.innerHTML = "";

        openWindows.forEach(name => {
            const win = findWindow(name);
            if (!win) return;

            const button = document.createElement("button");

            button.type = "button";
            button.className = "taskbar-app-button";
            button.textContent =
                win.dataset.appTitle ||
                win.querySelector(".window-title")?.textContent ||
                name.charAt(0).toUpperCase() + name.slice(1);

            button.addEventListener("click", () => {
                if (win.classList.contains("window-minimized")) {
                    win.classList.remove("window-minimized");
                    win.style.display = "";
                }

                focusWindow(win);
            });

            container.appendChild(button);
        });
    }

    /* -----------------------------------------------------
       OPEN APPLICATIONS
    ----------------------------------------------------- */

    function openApp(appName) {
        const win = findWindow(appName);

        if (!win) {
            console.warn("PATKOOL DIGITAL: Application not found:", appName);
            return;
        }

        win.classList.remove("window-minimized", "is-hidden", "hidden");
        win.style.display = "";
        win.classList.add("window-open");

        openWindows.add(getWindowName(win));

        focusWindow(win);
        updateTaskbar();

        closeStartMenu();

        const firstTab = $(".app-nav[data-app-tab]", win);

        if (firstTab) {
            activateTab(firstTab);
        }
    }

    /* -----------------------------------------------------
       CLOSE APPLICATIONS
    ----------------------------------------------------- */

    function closeApp(win) {
        if (!win) return;

        win.classList.remove("window-open", "window-focused");
        win.classList.remove("window-minimized");

        win.style.display = "none";

        openWindows.delete(getWindowName(win));

        updateTaskbar();
    }

    /* -----------------------------------------------------
       MINIMISE APPLICATIONS
    ----------------------------------------------------- */

    function minimiseApp(win) {
        if (!win) return;

        win.classList.add("window-minimized");
        win.style.display = "none";

        updateTaskbar();
    }

    /* -----------------------------------------------------
       MAXIMISE / RESTORE APPLICATIONS
    ----------------------------------------------------- */

    function maximiseApp(win, button) {
        if (!win) return;

        const maximised = win.classList.toggle("window-maximized");

        if (button) {
            button.setAttribute(
                "aria-label",
                maximised ? "Restore window" : "Maximise window"
            );
        }

        focusWindow(win);
    }

    /* -----------------------------------------------------
       APP TAB NAVIGATION
    ----------------------------------------------------- */

    function activateTab(button) {
        const win = button.closest(".app-window");
        if (!win) return;

        const tabName = button.dataset.appTab;

        $$(".app-nav[data-app-tab]", win).forEach(tab => {
            const active = tab === button;

            tab.classList.toggle("active", active);
            tab.setAttribute("aria-selected", String(active));
        });

        $$(".app-tab-panel[data-app-panel]", win).forEach(panel => {
            const active = panel.dataset.appPanel === tabName;

            panel.classList.toggle("active", active);
            panel.hidden = !active;
        });
    }

    /* -----------------------------------------------------
       START MENU
    ----------------------------------------------------- */

    const startMenu = $("#start-menu");

    function closeStartMenu() {
        if (!startMenu) return;

        startMenu.classList.remove("active", "open");
        startMenu.setAttribute("aria-hidden", "true");
    }

    function toggleStartMenu() {
        if (!startMenu) return;

        const opening = !startMenu.classList.contains("active");

        startMenu.classList.toggle("active", opening);
        startMenu.classList.toggle("open", opening);
        startMenu.setAttribute("aria-hidden", String(!opening));
    }

    /* -----------------------------------------------------
       WINDOW DRAGGING
    ----------------------------------------------------- */

    function enableDragging(win) {
        const titlebar = $(".window-titlebar", win);
        if (!titlebar) return;

        let dragging = false;
        let startX = 0;
        let startY = 0;
        let initialLeft = 0;
        let initialTop = 0;

        titlebar.addEventListener("pointerdown", event => {
            if (event.target.closest("button")) return;
            if (win.classList.contains("window-maximized")) return;
            if (window.innerWidth <= 650) return;

            dragging = true;

            const rect = win.getBoundingClientRect();

            startX = event.clientX;
            startY = event.clientY;
            initialLeft = rect.left;
            initialTop = rect.top;

            win.style.left = `${rect.left}px`;
            win.style.top = `${rect.top}px`;
            win.style.transform = "none";

            titlebar.setPointerCapture(event.pointerId);
            focusWindow(win);
        });

        titlebar.addEventListener("pointermove", event => {
            if (!dragging) return;

            const deltaX = event.clientX - startX;
            const deltaY = event.clientY - startY;

            const maxLeft = window.innerWidth - 100;
            const maxTop = window.innerHeight - 100;

            const newLeft = Math.max(
                0,
                Math.min(maxLeft, initialLeft + deltaX)
            );

            const newTop = Math.max(
                0,
                Math.min(maxTop, initialTop + deltaY)
            );

            win.style.left = `${newLeft}px`;
            win.style.top = `${newTop}px`;
        });

        const stopDragging = () => {
            dragging = false;
        };

        titlebar.addEventListener("pointerup", stopDragging);
        titlebar.addEventListener("pointercancel", stopDragging);
    }

    $$(".app-window").forEach(enableDragging);

    /* -----------------------------------------------------
       GLOBAL CLICK HANDLING
    ----------------------------------------------------- */

    document.addEventListener("click", event => {
        const openButton = event.target.closest(
            "[data-open-app], .desktop-icon, .mobile-app-grid button"
        );

        if (openButton) {
            const appName =
                openButton.dataset.openApp ||
                openButton.dataset.app ||
                openButton.dataset.window;

            if (appName) {
                openApp(appName);
                return;
            }
        }

        const closeButton = event.target.closest("[data-close-window]");

        if (closeButton) {
            closeApp(closeButton.closest(".app-window"));
            return;
        }

        const minimiseButton =
            event.target.closest("[data-minimize-window]");

        if (minimiseButton) {
            minimiseApp(minimiseButton.closest(".app-window"));
            return;
        }

        const maximiseButton =
            event.target.closest("[data-maximize-window]");

        if (maximiseButton) {
            maximiseApp(
                maximiseButton.closest(".app-window"),
                maximiseButton
            );
            return;
        }

        const tabButton = event.target.closest(
            ".app-nav[data-app-tab]"
        );

        if (tabButton) {
            activateTab(tabButton);
            return;
        }

        if (event.target.closest("[data-start-toggle]")) {
            toggleStartMenu();
            return;
        }

        if (
            startMenu &&
            !event.target.closest("#start-menu")
        ) {
            closeStartMenu();
        }

        const clickedWindow = event.target.closest(".app-window");

        if (clickedWindow) {
            focusWindow(clickedWindow);
        }
    });

    /* -----------------------------------------------------
       SEARCH INSIDE APPLICATIONS
    ----------------------------------------------------- */

    $$(".app-search").forEach(searchInput => {
        searchInput.addEventListener("input", () => {
            const query = searchInput.value.toLowerCase().trim();

            const win = searchInput.closest(".app-window") ||
                document;

            const items = $$(
                "[data-search-item], .app-card, .app-list-item",
                win
            );

            items.forEach(item => {
                const matches =
                    item.textContent.toLowerCase().includes(query);

                item.style.display = matches ? "" : "none";
            });
        });
    });

    /* -----------------------------------------------------
       AI ASSISTANT PANEL
       Interface toggle only — no live AI connection yet.
    ----------------------------------------------------- */

    const aiButton = $("#ai-assistant-button");
    const aiPanel = $("#ai-assistant-panel");
    const aiClose = $("#ai-close-button");

    if (aiButton && aiPanel) {
        aiButton.addEventListener("click", () => {
            aiPanel.classList.toggle("active");
            aiPanel.classList.toggle("open");
        });
    }

    if (aiClose && aiPanel) {
        aiClose.addEventListener("click", () => {
            aiPanel.classList.remove("active", "open");
        });
    }

    /* -----------------------------------------------------
       KEYBOARD SHORTCUTS
    ----------------------------------------------------- */

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeStartMenu();

            if (aiPanel) {
                aiPanel.classList.remove("active", "open");
            }
        }

        if (
            event.altKey &&
            event.key === "F4"
        ) {
            const focused = $(".app-window.window-focused");

            if (focused) {
                event.preventDefault();
                closeApp(focused);
            }
        }
    });

    /* -----------------------------------------------------
       INITIAL WINDOW STATE
    ----------------------------------------------------- */

    $$(".app-window").forEach(win => {
        if (
            !win.classList.contains("window-open") &&
            !win.classList.contains("is-hidden")
        ) {
            win.style.display = "none";
        }
    });

    updateTaskbar();

    console.log(
        "%cPATKOOL DIGITAL",
        "color:#20d9ff;font-size:20px;font-weight:bold;"
    );

    console.log("Digital workstation initialised.");
});
