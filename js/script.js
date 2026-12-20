/* =========================================================
   PATKOOL DIGITAL — WORKSTATION CONTROLLER
   Navigation, windows, taskbar, clock, startup and AI panel
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const startupScreen = document.getElementById("startup-screen");
    const website = document.getElementById("website");

    /* -----------------------------------------------------
       STARTUP EXPERIENCE
    ----------------------------------------------------- */

    function startWorkstation() {
        if (!startupScreen) return;

        const heading = document.getElementById("welcome-heading");
        const message = document.getElementById("welcome-message");
        const status = document.getElementById("startup-status");

        let hasVisited = false;

        try {
            hasVisited = sessionStorage.getItem("patkoolVisited") === "true";
        } catch (error) {
            hasVisited = false;
        }

        if (heading) {
            heading.textContent = hasVisited ? "Welcome back!" : "Welcome!";
        }

        if (message) {
            message.textContent = hasVisited
                ? "Your digital workspace is ready."
                : "Your digital workspace is ready. Let's get to work.";
        }

        if (status) {
            status.textContent = "Loading your workspace...";
        }

        try {
            sessionStorage.setItem("patkoolVisited", "true");
        } catch (error) {
            // Continue without session storage.
        }

        if (website) {
            website.style.visibility = "visible";
        }

        window.setTimeout(() => {
            startupScreen.classList.add("hide");

            window.setTimeout(() => {
                startupScreen.style.display = "none";
            }, 750);
        }, 1700);
    }

    startWorkstation();

    /* -----------------------------------------------------
       APPLICATION WINDOWS
    ----------------------------------------------------- */

    const windows = Array.from(
        document.querySelectorAll(".desktop-window")
    );

    const taskbar = document.getElementById("taskbar-open-apps");

    let activeWindow = null;

    function getWindowTitle(appWindow) {
        const title = appWindow.querySelector(".window-titlebar span");

        if (title) {
            return title.textContent.trim();
        }

        return appWindow.id.replace("-window", "");
    }

    function updateTaskbar() {
        if (!taskbar) return;

        taskbar.innerHTML = "";

        windows.forEach((appWindow) => {
            if (appWindow.hidden) return;

            const button = document.createElement("button");
            button.className = "taskbar-app";
            button.type = "button";
            button.textContent = getWindowTitle(appWindow);

            button.addEventListener("click", () => {
                if (activeWindow === appWindow && !appWindow.hidden) {
                    appWindow.hidden = true;
                    activeWindow = null;
                    updateTaskbar();
                } else {
                    openWindow(appWindow.id);
                }
            });

            taskbar.appendChild(button);
        });
    }

    function openWindow(windowId) {
        const appWindow = document.getElementById(windowId);

        if (!appWindow || !appWindow.classList.contains("desktop-window")) {
            return;
        }

        windows.forEach((item) => {
            if (item !== appWindow) {
                item.hidden = true;
            }
        });

        appWindow.hidden = false;
        appWindow.classList.remove("maximized");

        activeWindow = appWindow;

        const startMenu = document.getElementById("start-menu");

        if (startMenu) {
            startMenu.hidden = true;
        }

        updateTaskbar();
        updateSidebar(windowId);
    }

    function closeWindow(appWindow) {
        if (!appWindow) return;

        appWindow.hidden = true;
        appWindow.classList.remove("maximized");

        if (activeWindow === appWindow) {
            activeWindow = null;
        }

        updateTaskbar();

        document.querySelectorAll(".sidebar-link[data-open-window]")
            .forEach((link) => link.classList.remove("active"));
    }

    function updateSidebar(windowId) {
        document.querySelectorAll(".sidebar-link[data-open-window]")
            .forEach((link) => {
                link.classList.toggle(
                    "active",
                    link.dataset.openWindow === windowId
                );
            });
    }

    /* -----------------------------------------------------
       OPEN WINDOWS FROM BUTTONS
    ----------------------------------------------------- */

    document.addEventListener("click", (event) => {
        const openButton = event.target.closest("[data-open-window]");

        if (openButton) {
            event.preventDefault();
            openWindow(openButton.dataset.openWindow);
            return;
        }

        const closeButton = event.target.closest("[data-close-window]");

        if (closeButton) {
            const appWindow = closeButton.closest(".desktop-window");
            closeWindow(appWindow);
            return;
        }

        const minimizeButton = event.target.closest("[data-minimize-window]");

        if (minimizeButton) {
            const appWindow = minimizeButton.closest(".desktop-window");

            if (appWindow) {
                appWindow.hidden = true;
                activeWindow = null;
                updateTaskbar();
            }

            return;
        }

        const maximizeButton = event.target.closest("[data-maximize-window]");

        if (maximizeButton) {
            const appWindow = maximizeButton.closest(".desktop-window");

            if (appWindow) {
                appWindow.classList.toggle("maximized");
            }

            return;
        }
    });

    /* -----------------------------------------------------
       START MENU
    ----------------------------------------------------- */

    const startMenu = document.getElementById("start-menu");

    function toggleStartMenu() {
        if (!startMenu) return;

        startMenu.hidden = !startMenu.hidden;
    }

    document.querySelectorAll("[data-start-toggle]").forEach((button) => {
        button.addEventListener("click", (event) => {
            event.stopPropagation();
            toggleStartMenu();
        });
    });

    document.addEventListener("click", (event) => {
        if (!startMenu || startMenu.hidden) return;

        const clickedInsideMenu = startMenu.contains(event.target);
        const clickedStartButton = event.target.closest("[data-start-toggle]");

        if (!clickedInsideMenu && !clickedStartButton) {
            startMenu.hidden = true;
        }
    });

    /* -----------------------------------------------------
       CLOCK AND DATE
    ----------------------------------------------------- */

    function updateClock() {
        const clock = document.getElementById("desktop-clock");
        const date = document.getElementById("desktop-date");

        const now = new Date();

        if (clock) {
            clock.textContent = now.toLocaleTimeString("en-ZA", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false
            });
        }

        if (date) {
            date.textContent = now.toLocaleDateString("en-ZA", {
                day: "2-digit",
                month: "short"
            });
        }
    }

    updateClock();
    window.setInterval(updateClock, 1000);

    /* -----------------------------------------------------
       CURRENT YEAR
    ----------------------------------------------------- */

    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    /* -----------------------------------------------------
       PATKOOL AI PANEL
    ----------------------------------------------------- */

    const aiButton = document.getElementById("ai-assistant-button");
    const aiPanel = document.getElementById("ai-assistant-panel");
    const aiClose = document.getElementById("ai-close-button");

    if (aiButton && aiPanel) {
        aiButton.addEventListener("click", () => {
            aiPanel.hidden = !aiPanel.hidden;
        });
    }

    if (aiClose && aiPanel) {
        aiClose.addEventListener("click", () => {
            aiPanel.hidden = true;
        });
    }

    /* -----------------------------------------------------
       KEYBOARD SHORTCUTS
    ----------------------------------------------------- */

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (startMenu) {
                startMenu.hidden = true;
            }

            if (aiPanel) {
                aiPanel.hidden = true;
            }

            if (activeWindow) {
                closeWindow(activeWindow);
            }
        }
    });

    /* -----------------------------------------------------
       INITIAL STATE
    ----------------------------------------------------- */

    windows.forEach((appWindow) => {
        appWindow.hidden = true;
    });

    if (startMenu) {
        startMenu.hidden = true;
    }

    if (aiPanel) {
        aiPanel.hidden = true;
    }

    updateTaskbar();
    updateClock();
       
    /* -----------------------------------------------------
       THE STRATEGY ROOM — FOUR SIGNATURE PIECES
    ----------------------------------------------------- */

    const strategyBoard = document.getElementById("strategy-board");
    const strategyInfo = document.getElementById("strategy-info");

    if (strategyBoard && strategyInfo) {

        const departments = {
            rook: {
                symbol: "♜",
                name: "IT SUPPORT",
                label: "TECHNOLOGY & SYSTEMS",
                description: "Computer troubleshooting, Windows installation, system optimisation, printer support and technical assistance."
            },
            knight: {
                symbol: "♞",
                name: "WEB & DEVELOPMENT",
                label: "DIGITAL INNOVATION",
                description: "Website design, web development, responsive layouts and Python automation solutions."
            },
            bishop: {
                symbol: "♝",
                name: "CREATIVE DESIGN",
                label: "BRANDING & IDENTITY",
                description: "Logo design, digital flyers, business cards and professional visual identity."
            },
            queen: {
                symbol: "♛",
                name: "DIGITAL & BUSINESS SOLUTIONS",
                label: "PRODUCTIVITY & GROWTH",
                description: "CV services, document support, office assistance and digital business services."
            }
        };

        const targets = {
            rook: "Computer & IT Support",
            knight: "Web Design & Development",
            bishop: "Graphic Design & Branding",
            queen: "Digital Productivity"
        };

        strategyBoard.innerHTML = "";

        Object.entries(departments).forEach(([key, piece]) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "strategy-square strategy-piece";
            button.dataset.department = key;
            button.setAttribute("aria-pressed", "false");

            button.innerHTML = `
                <span class="strategy-symbol">${piece.symbol}</span>
                <span class="strategy-piece-name">${piece.name}</span>
                <span class="strategy-piece-label">${piece.label}</span>
            `;

            strategyBoard.appendChild(button);
        });

        const exploreButton = document.createElement("button");

        exploreButton.type = "button";
        exploreButton.className =
            "primary-button strategy-explore-button";
        exploreButton.textContent = "Explore This Department →";
        exploreButton.hidden = true;

        strategyInfo.appendChild(exploreButton);

        let selectedDepartment = null;

        strategyBoard.addEventListener("click", (event) => {
            const selectedPiece = event.target.closest(
                ".strategy-piece[data-department]"
            );

            if (!selectedPiece) return;

            selectedDepartment = selectedPiece.dataset.department;

            const department = departments[selectedDepartment];

            strategyBoard.querySelectorAll(".strategy-piece")
                .forEach((piece) => {
                    piece.classList.remove("selected");
                    piece.setAttribute("aria-pressed", "false");
                });

            selectedPiece.classList.add("selected");
            selectedPiece.setAttribute("aria-pressed", "true");

            const heading = strategyInfo.querySelector("h3");
            const paragraph = strategyInfo.querySelector("p");

            if (heading) heading.textContent = department.name;
            if (paragraph) paragraph.textContent = department.description;

            exploreButton.hidden = false;
        });

        exploreButton.addEventListener("click", () => {
            if (!selectedDepartment) return;

            openWindow("services-window");

            const targetTitle = targets[selectedDepartment];

            const serviceCards = document.querySelectorAll(
                "#services-window article"
            );

            const targetCard = Array.from(serviceCards).find((card) => {
                const title = card.querySelector("h3");
                return title && title.textContent.trim() === targetTitle;
            });

            if (targetCard) {
                targetCard.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }
        });
    }


    console.log("PATKOOL DIGITAL workstation initialized successfully.");

});
