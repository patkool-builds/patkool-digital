document.addEventListener("DOMContentLoaded", () => {
    const startupScreen = document.getElementById("startup-screen");
    const startupStatus = document.getElementById("startup-status");
    const welcomeHeading = document.getElementById("welcome-heading");
    const welcomeMessage = document.getElementById("welcome-message");

    const mobileMenuButton = document.getElementById("mobile-menu-button");
    const navigation = document.getElementById("main-navigation");

    const aiButton = document.getElementById("ai-assistant-button");
    const aiPanel = document.getElementById("ai-assistant-panel");
    const aiCloseButton = document.getElementById("ai-close-button");

    // WELCOME EXPERIENCE
    function startWelcomeExperience() {
        if (!startupScreen) return;

        let isReturningVisitor = false;
        let hasSeenStartup = false;

        try {
            isReturningVisitor =
                localStorage.getItem("patkoolVisitor") === "true";

            hasSeenStartup =
                sessionStorage.getItem("patkoolStartupShown") === "true";

            localStorage.setItem("patkoolVisitor", "true");
            sessionStorage.setItem("patkoolStartupShown", "true");
        } catch (error) {
            console.info("Browser storage is unavailable.");
        }

        if (welcomeHeading) {
            welcomeHeading.textContent = isReturningVisitor
                ? "Welcome back!"
                : "Welcome!";
        }

        if (welcomeMessage) {
            welcomeMessage.textContent =
                "We're happy to have you here. We hope you enjoy our services as much as we'll enjoy bringing them to you.";
        }

        // Returning visitors who already saw the startup this session
        // go straight into the website.
        if (hasSeenStartup) {
            startupScreen.classList.add("startup-hidden");
            return;
        }

        const loadingMessages = [
            "Initialising PATKOOL DIGITAL...",
            "Preparing your digital experience...",
            "Connecting the dots...",
            "Almost ready..."
        ];

        let messageIndex = 0;

        if (startupStatus) {
            startupStatus.textContent = loadingMessages[0];
        }

        const messageInterval = setInterval(() => {
            messageIndex++;

            if (messageIndex < loadingMessages.length) {
                if (startupStatus) {
                    startupStatus.textContent =
                        loadingMessages[messageIndex];
                }
            } else {
                clearInterval(messageInterval);

                startupScreen.classList.add("startup-ready");

                setTimeout(() => {
                    startupScreen.classList.add("startup-hidden");
                }, 2200);
            }
        }, 850);
    }

    startWelcomeExperience();

    // MOBILE NAVIGATION
    if (mobileMenuButton && navigation) {
        mobileMenuButton.addEventListener("click", () => {
            const isOpen =
                navigation.classList.toggle("navigation-open");

            mobileMenuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navigation.classList.remove("navigation-open");
                mobileMenuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    // PATKOOL AI PANEL
    function openAIPanel() {
        if (!aiPanel) return;

        aiPanel.hidden = false;
        aiPanel.classList.add("ai-panel-open");

        if (aiButton) {
            aiButton.setAttribute("aria-expanded", "true");
        }
    }

    function closeAIPanel() {
        if (!aiPanel) return;

        aiPanel.classList.remove("ai-panel-open");
        aiPanel.hidden = true;

        if (aiButton) {
            aiButton.setAttribute("aria-expanded", "false");
        }
    }

    if (aiButton) {
        aiButton.addEventListener("click", () => {
            if (aiPanel && !aiPanel.hidden) {
                closeAIPanel();
            } else {
                openAIPanel();
            }
        });
    }

    if (aiCloseButton) {
        aiCloseButton.addEventListener("click", closeAIPanel);
    }

    // CLOSE AI PANEL WITH ESCAPE
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeAIPanel();

            if (navigation) {
                navigation.classList.remove("navigation-open");
            }

            if (mobileMenuButton) {
                mobileMenuButton.setAttribute("aria-expanded", "false");
            }
        }
    });

    // AUTOMATIC CURRENT YEAR
    const yearElements = document.querySelectorAll("[data-current-year]");

    yearElements.forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    console.log("PATKOOL DIGITAL system initialised successfully.");
});
