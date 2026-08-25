/* =========================================================
   KAFI — THE DIGITAL FILM
   Main JavaScript
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const loader = document.getElementById("loader");
    const enterButton = document.getElementById("enterButton");

    const cursor = document.querySelector(".cursor");
    const cursorTargets = document.querySelectorAll(
        "a, button, .build-item, .project-card, .lab-item, .identity-tags span"
    );


    /* =====================================================
       1. LOADING SCREEN
    ===================================================== */

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (loader) {
                loader.classList.add("hidden");
            }

        }, 2200);

    });


    /* =====================================================
       2. ENTER EXPERIENCE BUTTON
    ===================================================== */

    if (enterButton) {

        enterButton.addEventListener("click", () => {

            const identitySection =
                document.getElementById("identity");

            if (identitySection) {

                identitySection.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    }


    /* =====================================================
       3. CUSTOM CURSOR
    ===================================================== */

    if (cursor && window.innerWidth > 700) {

        let mouseX = 0;
        let mouseY = 0;

        let cursorX = 0;
        let cursorY = 0;


        document.addEventListener("mousemove", (event) => {

            mouseX = event.clientX;
            mouseY = event.clientY;

        });


        function animateCursor() {

            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;

            cursor.style.left = `${cursorX}px`;
            cursor.style.top = `${cursorY}px`;

            requestAnimationFrame(animateCursor);

        }


        animateCursor();


        /* Cursor hover */

        cursorTargets.forEach((element) => {

            element.addEventListener("mouseenter", () => {

                cursor.classList.add("active");

            });


            element.addEventListener("mouseleave", () => {

                cursor.classList.remove("active");

            });

        });

    }


    /* =====================================================
       4. SCROLL REVEAL
    ===================================================== */

    const revealElements = document.querySelectorAll(
        ".section-label, .identity-title, .identity-description, .build-item, .project-card, .thinking-content, .lab-item, .contact-content"
    );


    revealElements.forEach((element) => {

        element.style.opacity = "0";

        element.style.transform = "translateY(50px)";

        element.style.transition =
            "opacity 0.9s ease, transform 0.9s ease";

    });


    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });


    /* =====================================================
       5. BUILD ITEM STAGGER
    ===================================================== */

    const buildItems =
        document.querySelectorAll(".build-item");


    buildItems.forEach((item, index) => {

        item.style.transitionDelay =
            `${index * 0.08}s`;

    });


    /* =====================================================
       6. PROJECT IMAGE PARALLAX
    ===================================================== */

    const projectImages =
        document.querySelectorAll(".project-image");


    projectImages.forEach((project) => {

        project.addEventListener("mousemove", (event) => {

            if (window.innerWidth <= 700) return;


            const rect =
                project.getBoundingClientRect();


            const x =
                event.clientX - rect.left;


            const y =
                event.clientY - rect.top;


            const moveX =
                (x / rect.width - 0.5) * 10;


            const moveY =
                (y / rect.height - 0.5) * 10;


            const image =
                project.querySelector("img");


            if (image) {

                image.style.transform =
                    `scale(1.06) translate(${moveX}px, ${moveY}px)`;

            }

        });


        project.addEventListener("mouseleave", () => {

            const image =
                project.querySelector("img");


            if (image) {

                image.style.transform =
                    "scale(1) translate(0, 0)";

            }

        });

    });


    /* =====================================================
       7. NAVBAR SCROLL EFFECT
    ===================================================== */

    const navbar =
        document.querySelector(".navbar");


    window.addEventListener("scroll", () => {

        if (!navbar) return;


        if (window.scrollY > 80) {

            navbar.style.background =
                "rgba(5, 5, 5, 0.8)";

            navbar.style.borderBottom =
                "1px solid rgba(255,255,255,0.08)";

        } else {

            navbar.style.background =
                "rgba(5, 5, 5, 0.25)";

            navbar.style.borderBottom =
                "1px solid rgba(255,255,255,0.04)";

        }

    });


    /* =====================================================
       8. SCROLL PROGRESS
    ===================================================== */

    const progressBar =
        document.createElement("div");


    progressBar.style.position = "fixed";
    progressBar.style.top = "0";
    progressBar.style.left = "0";
    progressBar.style.height = "2px";
    progressBar.style.width = "0%";
    progressBar.style.background = "#c8ff00";
    progressBar.style.zIndex = "99999";
    progressBar.style.pointerEvents = "none";


    document.body.appendChild(progressBar);


    window.addEventListener("scroll", () => {

        const scrollTop =
            window.scrollY;


        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;


        const progress =
            documentHeight > 0
                ? (scrollTop / documentHeight) * 100
                : 0;


        progressBar.style.width =
            `${progress}%`;

    });


    /* =====================================================
       9. KEYBOARD EASTER EGG
       K → A → F → I
    ===================================================== */

    let secretCode = "";

    const targetCode = "kafi";


    document.addEventListener("keydown", (event) => {

        secretCode += event.key.toLowerCase();


        if (secretCode.length > targetCode.length) {

            secretCode =
                secretCode.slice(-targetCode.length);

        }


        if (secretCode === targetCode) {

            activateSecretMode();

            secretCode = "";

        }

    });


    /* =====================================================
       10. SECRET MODE
    ===================================================== */

    function activateSecretMode() {

        const overlay =
            document.createElement("div");


        overlay.style.position = "fixed";
        overlay.style.inset = "0";
        overlay.style.background = "#c8ff00";
        overlay.style.color = "#000";
        overlay.style.zIndex = "100000";
        overlay.style.display = "flex";
        overlay.style.flexDirection = "column";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.textAlign = "center";
        overlay.style.fontFamily = "Space Mono, monospace";
        overlay.style.padding = "30px";


        overlay.innerHTML = `

            <div style="
                font-size: clamp(45px, 8vw, 100px);
                font-weight: 900;
                letter-spacing: -5px;
            ">
                ACCESS GRANTED
            </div>

            <div style="
                margin-top: 20px;
                font-size: 12px;
                letter-spacing: 3px;
            ">
                WELCOME TO THE KAFI ARCHIVE
            </div>

            <button id="closeSecret" style="
                margin-top: 50px;
                padding: 15px 25px;
                border: 1px solid #000;
                background: transparent;
                color: #000;
                font-family: inherit;
                cursor: pointer;
            ">
                RETURN →
            </button>

        `;


        document.body.appendChild(overlay);


        document
            .getElementById("closeSecret")
            .addEventListener("click", () => {

                overlay.remove();

            });

    }


    /* =====================================================
       11. MAGNETIC BUTTON EFFECT
    ===================================================== */

    const magneticButtons =
        document.querySelectorAll(
            ".enter-button, .contact-button"
        );


    magneticButtons.forEach((button) => {

        if (window.innerWidth <= 700) return;


        button.addEventListener("mousemove", (event) => {

            const rect =
                button.getBoundingClientRect();


            const x =
                event.clientX - rect.left - rect.width / 2;


            const y =
                event.clientY - rect.top - rect.height / 2;


            button.style.transform =
                `translate(${x * 0.12}px, ${y * 0.12}px)`;

        });


        button.addEventListener("mouseleave", () => {

            button.style.transform =
                "translate(0, 0)";

        });

    });


    /* =====================================================
       12. IMAGE LAZY LOADING
    ===================================================== */

    const images =
        document.querySelectorAll("img");


    images.forEach((image) => {

        image.loading = "lazy";

    });


    /* =====================================================
       13. FEATURED VIDEO
    ===================================================== */

    const video =
        document.querySelector(".background-video");


    if (video) {

        video.addEventListener("loadeddata", () => {

            video.style.opacity = "0.6";

        });


        video.addEventListener("error", () => {

            console.log(
                "Featured video could not be loaded."
            );

        });

    }


    /* =====================================================
       14. PAGE READY
    ===================================================== */

    console.log(
        "%c KAFI SYSTEM ONLINE ",
        "background:#c8ff00;color:#000;font-weight:bold;padding:8px;"
    );

    console.log(
        "Visuals × Web × Technology"
    );

});