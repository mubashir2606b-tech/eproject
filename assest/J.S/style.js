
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





document.addEventListener("DOMContentLoaded", () => {
    fetch("./assest/J.S/data.json")
        .then((res) => {
            if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
            return res.json();
        })
        .then((data) => {
            // 1. Meta & Favicon
            if (data.meta?.title) document.title = data.meta.title;
            if (data.meta?.favicon) {
                let favicon = document.querySelector("link[rel='icon']");
                if (!favicon) {
                    favicon = document.createElement("link");
                    favicon.rel = "icon";
                    favicon.type = "image/png";
                    document.head.appendChild(favicon);
                }
                favicon.href = data.meta.favicon;
            }

            // 2. Navbar (Single-line Logo + Links)
            const logo = document.querySelector(".navbar .logo");
            if (logo) {
                if (data.navbar.logoImage) {
                    logo.innerHTML = `<img src="${data.navbar.logoImage}" alt="${data.navbar.logoAlt || "Alpine Ascent"}" style="height: 38px; width: auto; display: block; object-fit: contain;">`;
                } else {
                    logo.innerHTML = `${data.navbar.logoMain} <span>${data.navbar.logoHighlight}</span>`;
                }
            }

            const navLinks = document.getElementById("navLinks");
            if (navLinks) {
                navLinks.innerHTML = data.navbar.links
                    .map((link) => `<li><a href="${link.href}" class="${link.active ? "active" : ""}">${link.text}</a></li>`)
                    .join("");
            }

            const navBtn = document.querySelector(".navbar .nav-btn");
            if (navBtn) {
                navBtn.textContent = data.navbar.ctaButton.text;
                navBtn.href = data.navbar.ctaButton.href;
            }

            const visitorLabel = document.querySelector(".visitor-box span:last-child");
            if (visitorLabel) visitorLabel.textContent = data.navbar.visitorLabel;

            // 3. Hero Slider
            const heroSection = document.getElementById("home");
            const slides = data.hero?.slides || [];
            if (heroSection && slides.length > 0) {
                let currentSlide = 0;
                heroSection.style.transition = "background-image 0.7s ease-in-out";
                heroSection.style.backgroundSize = "cover";
                heroSection.style.backgroundPosition = "center";

                // Add Slider Arrows & Dots without changing existing hero structure
                const controlsWrap = document.createElement("div");
                controlsWrap.className = "hero-slider-controls";
                controlsWrap.style.cssText = "position:absolute; right:40px; top:50%; transform:translateY(-50%); display:flex; flex-direction:column; gap:10px; z-index:5;";

                const prevBtn = document.createElement("button");
                prevBtn.innerHTML = "&#8593;";
                prevBtn.title = "Previous Slide";
                prevBtn.style.cssText = "width:38px; height:38px; border-radius:50%; border:1px solid rgba(255,255,255,0.4); background:rgba(11,25,44,0.6); color:#fff; cursor:pointer; font-size:16px;";

                const nextBtn = document.createElement("button");
                nextBtn.innerHTML = "&#8595;";
                nextBtn.title = "Next Slide";
                nextBtn.style.cssText = "width:38px; height:38px; border-radius:50%; border:1px solid rgba(255,255,255,0.4); background:rgba(11,25,44,0.6); color:#fff; cursor:pointer; font-size:16px;";

                controlsWrap.appendChild(prevBtn);
                controlsWrap.appendChild(nextBtn);
                heroSection.style.position = "relative";
                heroSection.appendChild(controlsWrap);

                const renderSlide = (index) => {
                    const s = slides[index];
                    if (s.backgroundImage) {
                        heroSection.style.backgroundImage = `linear-gradient(rgba(11, 25, 44, 0.58), rgba(11, 25, 44, 0.72)), url('${s.backgroundImage}')`;
                    }

                    const heroSmall = heroSection.querySelector(".small-heading");
                    if (heroSmall) heroSmall.textContent = s.smallHeading;

                    const heroH1 = heroSection.querySelector("h1");
                    if (heroH1) heroH1.innerHTML = `${s.titleLine1}<br><span>${s.titleHighlight}</span><br>${s.titleLine3}`;

                    const heroDesc = heroSection.querySelector(".hero-content > p:not(.small-heading)");
                    if (heroDesc) heroDesc.textContent = s.description;

                    const heroBtns = heroSection.querySelectorAll(".hero-buttons a");
                    if (heroBtns.length >= 2) {
                        heroBtns[0].textContent = s.primaryBtn.text;
                        heroBtns[0].href = s.primaryBtn.href;
                        heroBtns[1].textContent = s.secondaryBtn.text;
                        heroBtns[1].href = s.secondaryBtn.href;
                    }

                    const heroBottomSpans = heroSection.querySelectorAll(".hero-bottom span");
                    if (heroBottomSpans.length >= 2) {
                        heroBottomSpans[0].textContent = s.bottomLeft;
                        heroBottomSpans[1].textContent = s.bottomRight || `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
                    }
                };

                renderSlide(currentSlide);

                const nextSlide = () => {
                    currentSlide = (currentSlide + 1) % slides.length;
                    renderSlide(currentSlide);
                };

                const prevSlide = () => {
                    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                    renderSlide(currentSlide);
                };

                let sliderTimer = setInterval(nextSlide, data.hero.autoPlayInterval || 5000);

                const resetTimer = () => {
                    clearInterval(sliderTimer);
                    sliderTimer = setInterval(nextSlide, data.hero.autoPlayInterval || 5000);
                };

                nextBtn.addEventListener("click", () => {
                    nextSlide();
                    resetTimer();
                });

                prevBtn.addEventListener("click", () => {
                    prevSlide();
                    resetTimer();
                });
            }

            // 4. About
            const aboutImg = document.querySelector("#about .about-image img");
            if (aboutImg) {
                aboutImg.src = data.about.image.src;
                aboutImg.alt = data.about.image.alt;
            }
            const aboutSub = document.querySelector("#about .subtitle");
            if (aboutSub) aboutSub.textContent = data.about.subtitle;

            const aboutH2 = document.querySelector("#about h2");
            if (aboutH2) aboutH2.innerHTML = `${data.about.titlePrefix} <span>${data.about.titleHighlight}</span>`;

            const aboutDesc = document.querySelector("#about .about-content > p:not(.subtitle)");
            if (aboutDesc) aboutDesc.textContent = data.about.description;

            const aboutBtn = document.querySelector("#about .btn");
            if (aboutBtn) {
                aboutBtn.textContent = data.about.button.text;
                aboutBtn.href = data.about.button.href;
            }

            // 5. Records
            const recSub = document.querySelector("#records .subtitle");
            if (recSub) recSub.textContent = data.records.subtitle;
            const recH2 = document.querySelector("#records h2");
            if (recH2) recH2.textContent = data.records.title;
            const recDesc = document.querySelector("#records .section-heading > p:last-child");
            if (recDesc) recDesc.textContent = data.records.description;
            const recContainer = document.querySelector("#records .card-container");
            if (recContainer) {
                recContainer.innerHTML = data.records.cards
                    .map((card) => `
                        <div class="card">
                            <img src="${card.image}" alt="${card.alt}">
                            <div class="card-content">
                                <h3>${card.title}</h3>
                                <p>${card.description}</p>
                                <a href="${card.linkHref}">${card.linkText}</a>
                            </div>
                        </div>`)
                    .join("");
            }

            // 6. Clubs
            const clubSub = document.querySelector("#clubs .subtitle");
            if (clubSub) clubSub.textContent = data.clubs.subtitle;
            const clubH2 = document.querySelector("#clubs h2");
            if (clubH2) clubH2.textContent = data.clubs.title;
            const clubDesc = document.querySelector("#clubs .section-heading > p:last-child");
            if (clubDesc) clubDesc.textContent = data.clubs.description;
            const clubContainer = document.querySelector("#clubs .club-container");
            if (clubContainer) {
                clubContainer.innerHTML = data.clubs.items
                    .map((item) => `
                        <div class="club-box">
                            <div class="club-icon">${item.icon}</div>
                            <h3>${item.title}</h3>
                            <p>${item.description}</p>
                        </div>`)
                    .join("");
            }

            // 7. Location
            const locSub = document.querySelector("#locationSection .subtitle");
            if (locSub) locSub.textContent = data.locationSection.subtitle;
            const locH2 = document.querySelector("#locationSection h2");
            if (locH2) locH2.textContent = data.locationSection.title;
            const locDesc = document.querySelector("#locationSection .location-content > p:nth-of-type(2)");
            if (locDesc) locDesc.textContent = data.locationSection.description;
            const locBtn = document.getElementById("locationBtn");
            if (locBtn) locBtn.textContent = data.locationSection.buttonText;
            const locRes = document.getElementById("locationResult");
            if (locRes) locRes.textContent = data.locationSection.defaultResult;
            const mapFrame = document.getElementById("mapFrame");
            if (mapFrame) mapFrame.src = data.locationSection.mapSrc;

            // 8. Stories
            const storySub = document.querySelector("#stories .subtitle");
            if (storySub) storySub.textContent = data.stories.subtitle;
            const storyH2 = document.querySelector("#stories h2");
            if (storyH2) storyH2.textContent = data.stories.title;
            const storyDesc = document.querySelector("#stories .section-heading > p:last-child");
            if (storyDesc) storyDesc.textContent = data.stories.description;
            const storyContainer = document.querySelector("#stories .story-container");
            if (storyContainer) {
                storyContainer.innerHTML = data.stories.cards
                    .map((card) => `
                        <div class="story-card">
                            <img src="${card.image}" alt="${card.alt}">
                            <div class="story-content">
                                <h3>${card.title}</h3>
                                <p>${card.description}</p>
                            </div>
                        </div>`)
                    .join("");
            }

            // 9. Gallery
            const galSub = document.querySelector("#gallery .subtitle");
            if (galSub) galSub.textContent = data.gallery.subtitle;
            const galH2 = document.querySelector("#gallery h2");
            if (galH2) galH2.textContent = data.gallery.title;
            const galDesc = document.querySelector("#gallery .section-heading > p:last-child");
            if (galDesc) galDesc.textContent = data.gallery.description;
            const galContainer = document.querySelector("#gallery .gallery-container");
            if (galContainer) {
                galContainer.innerHTML = data.gallery.images
                    .map((img) => `<img src="${img.src}" alt="${img.alt}">`)
                    .join("");
            }

            // 10. Developments
            const devSub = document.querySelector("#developments .subtitle");
            if (devSub) devSub.textContent = data.developments.subtitle;
            const devH2 = document.querySelector("#developments h2");
            if (devH2) devH2.textContent = data.developments.title;
            const devDesc = document.querySelector("#developments .section-heading > p:last-child");
            if (devDesc) devDesc.textContent = data.developments.description;
            const devContainer = document.querySelector("#developments .development-container");
            if (devContainer) {
                devContainer.innerHTML = data.developments.items
                    .map((item) => `
                        <div class="development-box">
                            <h3>${item.title}</h3>
                            <p>${item.description}</p>
                        </div>`)
                    .join("");
            }

            // 11. Safety
            const safeSub = document.querySelector("#safety .subtitle");
            if (safeSub) safeSub.textContent = data.safety.subtitle;
            const safeH2 = document.querySelector("#safety h2");
            if (safeH2) safeH2.textContent = data.safety.title;
            const safeDesc = document.querySelector("#safety .section-heading > p:last-child");
            if (safeDesc) safeDesc.textContent = data.safety.description;
            const safeContainer = document.querySelector("#safety .safety-container");
            if (safeContainer) {
                safeContainer.innerHTML = data.safety.items
                    .map((item) => `
                        <div class="safety-item">
                            <span>${item.number}</span>
                            <div>
                                <h3>${item.title}</h3>
                                <p>${item.description}</p>
                            </div>
                        </div>`)
                    .join("");
            }

            // 12. Contact
            const conSub = document.querySelector("#contact .subtitle");
            if (conSub) conSub.textContent = data.contact.subtitle;
            const conH2 = document.querySelector("#contact h2");
            if (conH2) conH2.textContent = data.contact.title;
            const conDesc = document.querySelector("#contact .section-heading > p:last-child");
            if (conDesc) conDesc.textContent = data.contact.description;

            const contactForm = document.getElementById("contactForm");
            if (contactForm) {
                contactForm.querySelector('[name="name"]').placeholder = data.contact.placeholders.name;
                contactForm.querySelector('[name="email"]').placeholder = data.contact.placeholders.email;
                contactForm.querySelector('[name="subject"]').placeholder = data.contact.placeholders.subject;
                contactForm.querySelector('[name="message"]').placeholder = data.contact.placeholders.message;
                contactForm.querySelector("button").textContent = data.contact.submitButton;
            }
            const thankYou = document.getElementById("thankYouMessage");
            if (thankYou) thankYou.textContent = data.contact.thankYouMessage;

            // 13. Footer
            const footerLogo = document.querySelector(".footer-about h2");
            if (footerLogo) {
                if (data.footer.about.logoImage) {
                    footerLogo.innerHTML = `<img src="${data.footer.about.logoImage}" alt="Alpine Ascent" style="height: 44px; width: auto; display: block; margin-bottom: 12px;">`;
                } else {
                    footerLogo.innerHTML = `${data.footer.about.logoMain} <span>${data.footer.about.logoHighlight}</span>`;
                }
            }
            const footerAboutP = document.querySelector(".footer-about p");
            if (footerAboutP) footerAboutP.textContent = data.footer.about.description;

            const footerCols = document.querySelectorAll(".footer-links");
            if (footerCols.length >= 2) {
                footerCols[0].innerHTML =
                    `<h3>${data.footer.quickLinksTitle}</h3>` +
                    data.footer.quickLinks.map((l) => `<a href="${l.href}">${l.text}</a>`).join("");

                footerCols[1].innerHTML = `
                    <h3>${data.footer.contactTitle}</h3>
                    <p>${data.footer.email}</p>
                    <p>${data.footer.phone}</p>`;
            }

            const newsH3 = document.querySelector(".footer-newsletter h3");
            if (newsH3) newsH3.textContent = data.footer.newsletter.title;
            const newsP = document.querySelector(".footer-newsletter > p:first-of-type");
            if (newsP) newsP.textContent = data.footer.newsletter.description;
            const newsInput = document.querySelector("#newsletterForm input");
            if (newsInput) newsInput.placeholder = data.footer.newsletter.placeholder;
            const newsBtn = document.querySelector("#newsletterForm button");
            if (newsBtn) newsBtn.textContent = data.footer.newsletter.buttonText;
            const newsMsg = document.getElementById("newsletterMessage");
            if (newsMsg) newsMsg.textContent = data.footer.newsletter.thankYouMessage;
            const copyP = document.querySelector(".footer-bottom p");
            if (copyP) copyP.textContent = data.footer.copyright;

            // 14. Ticker
            const ticker = document.querySelector(".ticker-marquee");
            if (ticker) ticker.textContent = data.ticker.marqueeText;

            // 15. Reveal all sections once data is populated
            document.querySelectorAll(".reveal").forEach((el) => {
                el.classList.add("active");
                el.style.opacity = "1";
                el.style.transform = "translateY(0)";
            });
        })
        .catch((err) => console.error("Error loading JSON data:", err));

    // --- Interactive Features ---

    // Mobile Menu Toggle
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");
    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // Visitor Counter
    const visitorCountEl = document.getElementById("visitorCount");
    if (visitorCountEl) {
        let count = parseInt(localStorage.getItem("alpine_visitor_count") || "1042", 10) + 1;
        localStorage.setItem("alpine_visitor_count", count);
        visitorCountEl.textContent = String(count).padStart(6, "0");
    }

    // Find My Location Button
    const locationBtn = document.getElementById("locationBtn");
    const locationResult = document.getElementById("locationResult");
    const mapFrame = document.getElementById("mapFrame");
    if (locationBtn && locationResult && mapFrame) {
        locationBtn.addEventListener("click", () => {
            if (!navigator.geolocation) {
                locationResult.textContent = "Geolocation is not supported by your browser.";
                return;
            }
            locationResult.textContent = "Locating...";
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    const { latitude, longitude } = pos.coords;
                    locationResult.textContent = `Latitude: ${latitude.toFixed(4)}, Longitude: ${longitude.toFixed(4)}`;
                    mapFrame.src = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
                },
                () => {
                    locationResult.textContent = "Unable to retrieve your location. Please allow location access.";
                }
            );
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById("contactForm");
    const thankYouMessage = document.getElementById("thankYouMessage");
    if (contactForm && thankYouMessage) {
        thankYouMessage.style.display = "none";
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            thankYouMessage.style.display = "block";
            contactForm.reset();
        });
    }

    // Newsletter Form Submission
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterMessage = document.getElementById("newsletterMessage");
    if (newsletterForm && newsletterMessage) {
        newsletterMessage.style.display = "none";
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            newsletterMessage.style.display = "block";
            newsletterForm.reset();
        });
    }

    // Live Date & Time in Bottom Ticker
    const dateTimeEl = document.getElementById("dateTime");
    if (dateTimeEl) {
        const updateClock = () => {
            const now = new Date();
            dateTimeEl.textContent = now.toLocaleString();
        };
        updateClock();
        setInterval(updateClock, 1000);
    }

    // Ticker Location
    const tickerLocEl = document.getElementById("location");
    if (tickerLocEl && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                tickerLocEl.textContent = `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`;
            },
            () => {
                tickerLocEl.textContent = "Location Unavailable";
            }
        );
    }

    // Back to Top Button
    const topBtn = document.getElementById("topBtn");
    if (topBtn) {
        window.addEventListener("scroll", () => {
            topBtn.style.display = window.scrollY > 300 ? "block" : "none";
        });
        topBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});