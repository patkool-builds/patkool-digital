/* =====================================================
   PATKOOL DIGITAL
   INTERACTIVE WEBSITE EXPERIENCE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ================================================
       1. CURRENT YEAR
    ================================================ */

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* ================================================
       2. MOBILE NAVIGATION
    ================================================ */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("click", event => {
            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                navLinks.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    /* ================================================
       3. SCROLL REVEAL ANIMATIONS
    ================================================ */

    const revealElements = document.querySelectorAll(
        ".section-heading, .service-card, .process-item, " +
        ".work-card, .expertise-content, .installation-panel, " +
        ".about-content, .about-visual"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(element => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    }


    /* ================================================
       4. WINDOWS INSTALLATION DEMONSTRATION
    ================================================ */

    const installPercent = document.getElementById("installPercent");
    const installBar = document.getElementById("installBar");

    if (installPercent && installBar) {

        let progress = 72;

        function animateInstallation() {

            progress = 72;

            installPercent.textContent = progress + "%";
            installBar.style.width = progress + "%";

            const progressInterval = setInterval(() => {

                progress += 1;

                installPercent.textContent = progress + "%";
                installBar.style.width = progress + "%";

                if (progress >= 100) {

                    clearInterval(progressInterval);

                    setTimeout(() => {
                        progress = 72;
                        installPercent.textContent = "72%";
                        installBar.style.width = "72%";
                    }, 1800);
                }

            }, 180);
        }

        animateInstallation();

        setInterval(animateInstallation, 8500);
    }


    /* ================================================
       5. PATKOOL AI CHAT INTERFACE
    ================================================ */

    const assistantWidget = document.getElementById("assistantWidget");
    const assistantLauncher = document.getElementById("assistantLauncher");
    const assistantClose = document.getElementById("assistantClose");
    const openAssistantButton = document.getElementById("openAssistant");

    const assistantPanel = document.getElementById("assistantPanel");
    const assistantMessages = document.getElementById("assistantMessages");
    const assistantForm = document.getElementById("assistantForm");
    const assistantInput = document.getElementById("assistantInput");

    const voiceButton = document.getElementById("voiceButton");
    const voiceStatus = document.getElementById("voiceStatus");

    let recognition = null;
    let isListening = false;


    /* Open and close assistant */

    function openAssistant() {

        if (!assistantWidget) return;

        assistantWidget.classList.add("open");

        assistantLauncher?.setAttribute("aria-expanded", "true");
        assistantPanel?.setAttribute("aria-hidden", "false");

        setTimeout(() => {
            assistantInput?.focus();
        }, 250);
    }

    function closeAssistant() {

        if (!assistantWidget) return;

        assistantWidget.classList.remove("open");

        assistantLauncher?.setAttribute("aria-expanded", "false");
        assistantPanel?.setAttribute("aria-hidden", "true");

        stopListening();
    }

    assistantLauncher?.addEventListener("click", openAssistant);
    assistantClose?.addEventListener("click", closeAssistant);
    openAssistantButton?.addEventListener("click", openAssistant);


    /* ================================================
       6. CHAT MESSAGE CREATION
    ================================================ */

    function addMessage(message, sender = "bot") {

        if (!assistantMessages) return;

        const messageElement = document.createElement("div");

        messageElement.classList.add(
            "chat-message",
            sender === "user" ? "user-message" : "bot-message"
        );

        // Use textContent to prevent HTML injection.
        messageElement.textContent = message;

        assistantMessages.appendChild(messageElement);

        assistantMessages.scrollTop = assistantMessages.scrollHeight;

        return messageElement;
    }


    /* ================================================
       7. ASSISTANT PREVIEW RESPONSES
       
       These are guided demo responses, not live AI.
    ================================================ */

    function getAssistantResponse(message) {

        const text = message.toLowerCase();

        if (
            text.includes("hello") ||
            text.includes("hi") ||
            text.includes("hey") ||
            text.includes("good morning")
        ) {
            return "Hello! 👋 Welcome to PATKOOL DIGITAL. What can I help you with today?";
        }

        if (
            text.includes("windows") ||
            text.includes("install") ||
            text.includes("operating system")
        ) {
            return "We offer Windows installation and setup assistance, including software, drivers and configuration guidance. Are you looking for Windows 10 or Windows 11 support?";
        }

        if (
            text.includes("printer") ||
            text.includes("hardware") ||
            text.includes("computer") ||
            text.includes("pc") ||
            text.includes("laptop")
        ) {
            return "We can help with basic PC and printer setup, configuration and troubleshooting. Tell us a little about the device and the issue you're experiencing.";
        }

        if (
            text.includes("python") ||
            text.includes("automation") ||
            text.includes("script")
        ) {
            return "PATKOOL DIGITAL explores practical Python automation, including simple scripts and file organisation. Tell us what task you'd like to automate.";
        }

        if (
            text.includes("cv") ||
            text.includes("resume") ||
            text.includes("document") ||
            text.includes("word") ||
            text.includes("excel")
        ) {
            return "We provide CV editing, document formatting and Microsoft Office assistance. What kind of document do you need help with?";
        }

        if (
            text.includes("website") ||
            text.includes("web design") ||
            text.includes("web development")
        ) {
            return "Interested in a website for your business? Great! Tell us what your business does and what you'd like your website to achieve.";
        }

        if (
            text.includes("price") ||
            text.includes("cost") ||
            text.includes("charge") ||
            text.includes("quote")
        ) {
            return "Pricing depends on the service and the work involved. Tell us what you need, and the PATKOOL DIGITAL team can discuss a suitable quotation with you.";
        }

        if (
            text.includes("contact") ||
            text.includes("email") ||
            text.includes("human") ||
            text.includes("person")
        ) {
            return "You can reach the PATKOOL DIGITAL team directly at patkooldigital@gmail.com. Send us a description of what you need, and we'll take it from there.";
        }

        if (
            text.includes("thank")
        ) {
            return "You're very welcome! Thanks for visiting PATKOOL DIGITAL. Is there anything else you'd like to know?";
        }

        return "Thanks for reaching out! I'd like to understand your request better. Could you tell me whether you need IT support, digital services, automation or a website? You can also contact our team at patkooldigital@gmail.com.";
    }


    /* ================================================
       8. SEND CHAT MESSAGE
    ================================================ */

    function handleMessage(message) {

        const cleanMessage = message.trim();

        if (!cleanMessage) return;

        addMessage(cleanMessage, "user");

        assistantInput.value = "";

        // Clearly identified preview response.
        const response = getAssistantResponse(cleanMessage);

        setTimeout(() => {

            addMessage(response, "bot");

            speakResponse(response);

        }, 550);
    }


    assistantForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!assistantInput) return;

        handleMessage(assistantInput.value);
    });


    /* ================================================
       9. QUICK QUESTION BUTTONS
    ================================================ */

    document.querySelectorAll(".chat-suggestions button").forEach(button => {

        button.addEventListener("click", () => {

            const question = button.textContent.trim();

            handleMessage(question);

        });

    });


    /* ================================================
       10. VOICE RESPONSE
       
       Uses the browser's built-in speech synthesis.
    ================================================ */

    function speakResponse(message) {

        if (!("speechSynthesis" in window)) return;

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(message);

        speech.lang = "en-ZA";
        speech.rate = 1;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }


    /* ================================================
       11. VOICE INPUT
       
       Requires browser support and microphone permission.
    ================================================ */

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (SpeechRecognition) {

        recognition = new SpeechRecognition();

        recognition.lang = "en-ZA";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {

            isListening = true;

            if (voiceStatus) {
                voiceStatus.textContent = "Listening... Speak now.";
            }

            voiceButton?.classList.add("listening");
        };


        recognition.onresult = event => {

            const transcript =
                event.results[0][0].transcript;

            if (assistantInput) {
                assistantInput.value = transcript;
                handleMessage(transcript);
            }
        };


        recognition.onerror = event => {

            isListening = false;

            voiceButton?.classList.remove("listening");

            if (voiceStatus) {

                if (event.error === "not-allowed") {
                    voiceStatus.textContent =
                        "Microphone permission was denied.";
                } else {
                    voiceStatus.textContent =
                        "Voice input unavailable. Please type your message.";
                }
            }
        };


        recognition.onend = () => {

            isListening = false;

            voiceButton?.classList.remove("listening");

            if (voiceStatus) {
                voiceStatus.textContent =
                    "Voice input ready when available.";
            }
        };


    } else {

        if (voiceStatus) {
            voiceStatus.textContent =
                "Voice input is not supported in this browser.";
        }

        if (voiceButton) {
            voiceButton.disabled = true;
            voiceButton.title = "Voice input is not supported by this browser";
        }
    }


    function stopListening() {

        if (recognition && isListening) {
            recognition.stop();
        }
    }


    voiceButton?.addEventListener("click", () => {

        if (!recognition) return;

        if (isListening) {

            stopListening();

        } else {

            try {

                window.speechSynthesis?.cancel();

                recognition.start();

            } catch (error) {

                if (voiceStatus) {
                    voiceStatus.textContent =
                        "Voice input could not start. Please try again.";
                }

            }
        }
    });


    /* ================================================
       12. ESCAPE KEY
    ================================================ */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeAssistant();

            navLinks?.classList.remove("open");

            menuToggle?.setAttribute("aria-expanded", "false");
        }

    });


    /* ================================================
       13. ACTIVE NAVIGATION
    ================================================ */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const activeId = entry.target.id;

                        navLinks?.querySelectorAll("a").forEach(link => {

                            link.classList.toggle(
                                "active",
                                link.getAttribute("href") === "#" + activeId
                            );

                        });
                    }
                });

            },
            {
                rootMargin: "-35% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    console.log(
        "PATKOOL DIGITAL | Interactive experience initialized."
    );

});
});
