// =================================
// FOR VENTIKA
// WEBSITE INTERACTION
// =================================


// ELEMENTS

const intro = document.getElementById("intro");

const mainContent = document.getElementById("mainContent");

const openButton = document.getElementById("openButton");

const backgroundMusic = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

const musicIcon = document.getElementById("musicIcon");


// OPEN WEBSITE

openButton.addEventListener("click", function () {

    // Hide opening page
    intro.style.opacity = "0";

    intro.style.transition = "opacity 1s ease";

    setTimeout(function () {

        intro.style.display = "none";

        // Show main website
        mainContent.classList.remove("hidden");

        // Scroll to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 1000);

});


// MUSIC PLAYER

let musicPlaying = false;

musicButton.addEventListener("click", function () {

    if (!musicPlaying) {

        backgroundMusic.play()
            .then(function () {

                musicPlaying = true;

                musicIcon.textContent = "♫";

                musicButton.classList.add("playing");

            })
            .catch(function () {

                alert(
                    "Musik belum tersedia. Masukkan file background.mp3 ke folder assets."
                );

            });

    } else {

        backgroundMusic.pause();

        musicPlaying = false;

        musicIcon.textContent = "♪";

        musicButton.classList.remove("playing");

    }

});


// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".story-paper, .memory-card, .memory-note, .universe-card, .ldko-paper, .letter"
);

const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform += " translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(function (element) {

    element.style.opacity = "0";

    element.style.transition =
        "opacity 1s ease, transform 1s ease";

    element.style.transform += " translateY(25px)";

    observer.observe(element);

});


// CONSOLE MESSAGE

console.log(
    "%cFor Ventika ♡",
    "color: #a46d60; font-size: 25px; font-family: serif;"
);

console.log(
    "A little story made with gratitude by Syafiq."
);