// ========================================
// DOWNLOAD BUTTON ANIMATION
// ========================================

const downloadButtons =
    document.querySelectorAll(".download");


downloadButtons.forEach((button) => {

    button.addEventListener("click", () => {

        button.animate(
            [
                {
                    transform: "scale(1)"
                },

                {
                    transform: "scale(.96)"
                },

                {
                    transform: "scale(1)"
                }
            ],
            {
                duration: 180,

                easing: "ease-out"
            }
        );

    });

});


// ========================================
// SCROLL REVEAL
// ========================================

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (!entry.isIntersecting) {
                    return;
                }


                entry.target.animate(
                    [
                        {
                            opacity: 0,

                            transform:
                                "translateY(18px)"
                        },

                        {
                            opacity: 1,

                            transform:
                                "translateY(0)"
                        }
                    ],
                    {
                        duration: 500,

                        easing:
                            "cubic-bezier(.2,.7,.2,1)",

                        fill: "forwards"
                    }
                );


                observer.unobserve(
                    entry.target
                );

            });

        },

        {
            threshold: 0.12
        }
    );


document
    .querySelectorAll(
        ".feature-grid article, .download-card"
    )
    .forEach((element) => {

        element.style.opacity = "0";

        observer.observe(element);

    });


// ========================================
// DISCORD BUTTON ANIMATION
// ========================================

const discordButtons =
    document.querySelectorAll(
        ".discord-top, .footer-discord"
    );


discordButtons.forEach((button) => {

    button.addEventListener("click", () => {

        button.animate(
            [
                {
                    transform: "scale(1)"
                },

                {
                    transform: "scale(.97)"
                },

                {
                    transform: "scale(1)"
                }
            ],
            {
                duration: 180,

                easing: "ease-out"
            }
        );

    });

});


// ========================================
// APP PREVIEW PARALLAX
// ========================================

const preview =
    document.querySelector(".app-preview");


if (preview) {

    preview.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                preview.getBoundingClientRect();

            const x =
                event.clientX - rect.left;

            const y =
                event.clientY - rect.top;


            const rotateY =
                ((x / rect.width) - .5) * 5;

            const rotateX =
                ((y / rect.height) - .5) * -3;


            preview.style.transform =
                `perspective(1200px)
                 rotateX(${rotateX}deg)
                 rotateY(${rotateY}deg)
                 translateY(-3px)`;

        }
    );


    preview.addEventListener(
        "mouseleave",
        () => {

            preview.style.transform =
                "perspective(1200px) rotateY(-3deg)";

        }
    );

}