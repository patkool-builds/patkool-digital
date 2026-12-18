
document.addEventListener("DOMContentLoaded", () => {
    // PATKOOL DIGITAL STARTUP EXPERIENCE
    const startupScreen = document.getElementById("startup-screen");
    const startupStatus = document.getElementById("startup-status");
    const welcomeHeading = document.getElementById("welcome-heading");
    const welcomeMessage = document.getElementById("welcome-message");

    function startWelcomeExperience() {
        if (!startupScreen) return;

        let returningVisitor = false;
        let startupAlreadyShown = false;

        try {
            returningVisitor =
                localStorage.getItem("patkoolVisitor") === "true";

            startupAlreadyShown =
                sessionStorage.getItem("patkoolStartupShown") === "true";

            localStorage.setItem("patkoolVisitor", "true");
            sessionStorage.setItem("patkoolStartupShown", "true");
        } catch (error) {
            console.info("Browser storage is unavailable.");
        }

        if (welcomeHeading) {
            welcomeHeading.textContent = returningVisitor
                ? "Welcome back!"
                : "Welcome!";
        }

        if (welcomeMessage) {
            welcomeMessage.textContent =
                "Your digital workspace is ready. Welcome to PATKOOL DIGITAL.";
        }

        if (startupAlreadyShown) {
            startupScreen.classList.add("startup-hidden");
            return;
        }

        const messages = [
            "Powering up PATKOOL DIGITAL...",
            "Loading your digital workspace...",
            "Preparing your applications...",
            "Almost ready..."
        ];

        let currentMessage = 0;

        if (startupStatus) {
            startupStatus.textContent = messages[0];
        }

        const bootInterval = setInterval(() => {
            currentMessage++;

            if (currentMessage < messages.length) {
                if (startupStatus) {
                    startupStatus.textContent = messages[currentMessage];
                }
                return;
            }

            clearInterval(bootInterval);

            startupScreen.classList.add("startup-ready");

            setTimeout(() => {
                startupScreen.classList.add("startup-hidden");
            }, 1600);

        }, 900);
    }

    startWelcomeExperience();


    // AI ASSISTANT PANEL
    const aiButton = document.getElementById("ai-assistant-button");
    const aiPanel = document.getElementById("ai-assistant-panel");
    const aiCloseButton = document.getElementById("ai-close-button");

    if (aiButton && aiPanel) {
        aiButton.addEventListener("click", () => {
            aiPanel.classList.toggle("active");
        });
    }

    if (aiCloseButton && aiPanel) {
        aiCloseButton.addEventListener("click", () => {
            aiPanel.classList.remove("active");
        });
    }
});
