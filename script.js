// ========================================
// JAI-VIK CARE AI
// WEBSITE INTERACTIONS
// ========================================


// ================= NAVIGATION =================

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        event.preventDefault();

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ================= GET STARTED =================

const getStartedButton = document.querySelector(".nav-btn");

getStartedButton.addEventListener("click", function () {

    document.querySelector("#features").scrollIntoView({
        behavior: "smooth"
    });

});


// ================= EXPLORE PLATFORM =================

const exploreButton = document.querySelector(".primary-btn");

exploreButton.addEventListener("click", function () {

    document.querySelector("#features").scrollIntoView({
        behavior: "smooth"
    });

});


// ================= WATCH DEMO =================

const demoButton = document.querySelector(".secondary-btn");

demoButton.addEventListener("click", function () {

    alert(
        "JAI-VIK CARE AI Demo is coming soon!"
    );

});


// ================= VOICE ASSISTANT =================

const voiceButton = document.getElementById("voiceButton");

if (voiceButton) {

    voiceButton.addEventListener("click", function () {

        if ("webkitSpeechRecognition" in window) {

            const recognition =
                new webkitSpeechRecognition();

            recognition.lang = "gu-IN";
            recognition.continuous = false;
            recognition.interimResults = false;

            voiceButton.textContent =
                "🎙️ Listening...";

            recognition.start();


            recognition.onresult = function (event) {

                const spokenText =
                    event.results[0][0].transcript;

                voiceButton.textContent =
                    "✓ " + spokenText;

            };


            recognition.onerror = function () {

                voiceButton.textContent =
                    "Try Again 🎙️";

            };


            recognition.onend = function () {

                setTimeout(function () {

                    voiceButton.textContent =
                        "🎙️ Tap to Speak";

                }, 3000);

            };

        } else {

            alert(
                "Voice recognition is not supported in this browser."
            );

        }

    });

}


// ================= LANGUAGE BUTTONS =================

const languageButtons =
    document.querySelectorAll(".language");

languageButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        languageButtons.forEach(function (btn) {

            btn.classList.remove("active");

        });

        button.classList.add("active");

    });

});


// ================= CROP DOCTOR BUTTON =================

const cropButton =
    document.querySelector(".crop-btn");

if (cropButton) {

    cropButton.addEventListener("click", function () {

        alert(
            "AI Crop Doctor will be available in the next step."
        );

    });

}


// ================= DASHBOARD BUTTON =================

const dashboardButton =
    document.querySelector(".dashboard-btn");

if (dashboardButton) {

    dashboardButton.addEventListener("click", function () {

        alert(
            "Full Farmer Dashboard will be connected soon."
        );

    });

}

// ================= MOBILE MENU =================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        mainNav.classList.toggle("active");

    });

    const mobileLinks = mainNav.querySelectorAll("a");

    mobileLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("active");

        });

    });

}

// ================= CONTACT FORM =================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value;

        alert(
            "Thank you, " + name +
            "! Your message has been received."
        );

        contactForm.reset();

    });

}