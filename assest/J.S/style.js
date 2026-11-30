
// Burger Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
    });
});

// Find My Location

const locationBtn = document.getElementById("locationBtn");
const locationResult = document.getElementById("locationResult");
const mapFrame = document.getElementById("mapFrame");

locationBtn.addEventListener("click", function() {

    if (navigator.geolocation) {

        locationResult.innerText = "Finding your location...";

        navigator.geolocation.getCurrentPosition(
            function(position) {

                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                locationResult.innerText =
                    "Your Location: " + latitude + ", " + longitude;

                mapFrame.src =
                    "https://www.google.com/maps/place/Mansehra,+Pakistan/@34.3307903,73.1542957,13z/data=!3m1!4b1!4m6!3m5!1s0x38de3c2e4b6d7a09:0x455450d6b009250a!8m2!3d34.3312587!4d73.1980009!16zL20vMDhkMzFx?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D" +
                    latitude + "," + longitude +
                    "&z=14&output=embed";
            },

            function() {
                locationResult.innerText =
                    "Unable to find location. Please allow location access.";
            }
        );

    } else {
        locationResult.innerText =
            "Geolocation is not supported by your browser.";
    }
});

// Contact Form

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get form data
    const formData = {
        name: contactForm.elements["name"].value,
        email: contactForm.elements["email"].value,
        subject: contactForm.elements["subject"].value,
        message: contactForm.elements["message"].value
    };

    // Get existing messages from Local Storage
    let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    // Save new message
    messages.push(formData);

    localStorage.setItem("contactMessages", JSON.stringify(messages));

    // Show thank you message
    document.getElementById("thankYouMessage").style.display = "block";

    // Reset form
    contactForm.reset();

});

const newsletterForm = document.getElementById("newsletterForm");

newsletterForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get email
    const email = newsletterForm.elements["email"].value;

    // Get existing subscribers
    let subscribers = JSON.parse(localStorage.getItem("newsletterSubscribers")) || [];

    // Check duplicate email
    if (subscribers.includes(email)) {
        alert("You are already subscribed!");
        return;
    }

    // Save email
    subscribers.push(email);

    localStorage.setItem(
        "newsletterSubscribers",
        JSON.stringify(subscribers)
    );

    // Show thank you message
    document.getElementById("newsletterMessage").style.display = "block";

    // Reset form
    newsletterForm.reset();

});

document.addEventListener("DOMContentLoaded", () => {
    function setText(id, value) {
        const element = document.getElementById(id);
        if (element) element.textContent = value ?? "";
    }

    // 1. VISITOR COUNTER (with rolling animation & 6-digit padding)
    try {
        let visitors = Number(localStorage.getItem("alpineVisitors") || 0);
        visitors++;
        localStorage.setItem("alpineVisitors", visitors);

        let current = Math.max(0, visitors - 25);
        const counterAnim = setInterval(() => {
            current++;
            if (current >= visitors) {
                current = visitors;
                clearInterval(counterAnim);
            }
            const formattedVisitors = String(current).padStart(6, "0");
            setText("visitorCount", formattedVisitors);
            setText("tickerVisitors", formattedVisitors);
        }, 30);
    } catch (error) {
        console.warn("Visitor counter unavailable:", error);
    }

    // 2. LIVE DATE AND TIME IN BOTTOM TICKER
    function updateDateTime() {
        setText("dateTime", new Date().toLocaleString());
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);

    function getUserLocation() {

    const locationElement = document.getElementById("location");

    if (!navigator.geolocation) {
        locationElement.textContent = "GPS not supported";
        return;
    }

    locationElement.textContent = "Locating...";

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            const accuracy = position.coords.accuracy;

            locationElement.textContent =
                `Lat: ${latitude.toFixed(6)}, Lon: ${longitude.toFixed(6)}`;

            console.log("Latitude:", latitude);
            console.log("Longitude:", longitude);
            console.log("Accuracy:", accuracy, "meters");

        },

        function(error) {

            console.error("GPS Error:", error.code, error.message);

            switch (error.code) {

                case 1:
                    locationElement.textContent = "Permission denied";
                    break;

                case 2:
                    locationElement.textContent = "GPS signal unavailable";
                    break;

                case 3:
                    locationElement.textContent = "Location request timed out";
                    break;

                default:
                    locationElement.textContent = "Unable to get location";
            }

        },

        {
            enableHighAccuracy: true,
            timeout: 30000,
            maximumAge: 0
        }
    );
}

getUserLocation();

    // 5. ACTIVE NAVIGATION HIGHLIGHTING (On Visit, Scroll, and Click)
    function updateActiveNavigation() {
        const sections = document.querySelectorAll("section[id]");
        const links = document.querySelectorAll("#navLinks a");

        let current = "home";

        if (window.scrollY < 120 && window.location.hash) {
            const hashId = window.location.hash.slice(1);
            if (document.getElementById(hashId)) {
                current = hashId;
            }
        } else {
            sections.forEach(section => {
                if (window.scrollY >= section.offsetTop - 180) {
                    current = section.id;
                }
            });

            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {
                current = "contact";
            }
        }

        if (current === "about") current = "home";
        if (current === "locationSection") current = "clubs";
        if (current === "developments") current = "gallery";

        links.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + current
            );
        });
    }

    window.addEventListener("scroll", updateActiveNavigation);
    window.addEventListener("hashchange", updateActiveNavigation);
    updateActiveNavigation();

    // 6. SMOOTH SCROLL & IMMEDIATE ACTIVE STATE ON CLICK
    document.addEventListener("click", event => {
        const link = event.target.closest('a[href^="#"]');
        if (!link) return;

        const href = link.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();

        document.querySelectorAll("#navLinks a").forEach(navLink => {
            navLink.classList.toggle("active", navLink.getAttribute("href") === href);
        });

        target.scrollIntoView({ behavior: "smooth" });
    });

    // 7. BACK TO TOP BUTTON
    const topBtn = document.getElementById("topBtn");
    if (topBtn) {
        topBtn.style.display = "none";

        window.addEventListener("scroll", () => {
            topBtn.style.display = window.scrollY > 500 ? "block" : "none";
        });

        topBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 8. SCROLL REVEAL ANIMATION
    function revealOnScroll() {
        document.querySelectorAll(".reveal").forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 100) {
                el.classList.add("active");
            }
        });
    }
    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();
});




