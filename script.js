
/* =================================
   ARIVAGAN ❤️ KARISTNA
   ANNIVERSARY WEBSITE
================================= */


/* 1. RELATIONSHIP TIMER */

const startDate = new Date("2024-10-20T00:00:00");

function updateTimer() {

    const now = new Date();

    let difference = now - startDate;

    if (difference < 0) {
        difference = 0;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateTimer();

setInterval(updateTimer, 1000);


/* 2. BACKGROUND MUSIC */

const music = document.getElementById("backgroundMusic");

function toggleMusic() {

    const musicBtn = document.getElementById("musicBtn");

    if (music.paused) {

        music.play().then(() => {

            musicBtn.textContent = "⏸ Pause Music";

        }).catch(() => {

            musicBtn.textContent = "🎵 Try Playing Again";

        });

    } else {

        music.pause();

        musicBtn.textContent = "🎵 Play Music";

    }
}


/* 3. START JOURNEY */

function startJourney() {

    document.getElementById("story").scrollIntoView({
        behavior: "smooth"
    });

}


/* 4. LOVE REASONS */

const reasons = [

    "Your beautiful smile makes my day. ❤️",

    "Your happiness is my happiness. 💗",

    "You make my world more beautiful. 🌹",

    "I love talking with you. 🥰",

    "You are my favourite person. 💞",

    "Every moment with you is special. ❤️",

    "You make me smile even on difficult days. 😊",

    "I want to create a beautiful future with you. 💍",

    "Your presence makes my life happier. 💖",

    "Because you are Karistna! ❤️"

];

function showReason() {

    const randomIndex = Math.floor(
        Math.random() * reasons.length
    );

    document.getElementById("reason").textContent =
        reasons[randomIndex];

}


/* 5. LOVE LETTER */

const loveLetter = `
My Dear baby ❤️,

I don't know how to describe my feelings
completely in words.

Since 20 October 2024,
you have been a beautiful part of my life.

These 26 months gave me so many memories,
smiles and unforgettable moments.

I may not be perfect,
but my love and care for you are real.

I don't just want to celebrate today.
I want to celebrate every beautiful
moment we create together.

Thank you for being you.

You are special to me.

Forever yours,
Arivagan ❤️
`;

function openLetter() {

    const letterText = document.getElementById("letterText");

    if (letterText.textContent.includes("There is a special")) {

        letterText.textContent = loveLetter;

    } else {

        letterText.textContent =
            "My love for you is endless. ❤️";

    }

}


/* 6. SECRET MESSAGE */

function unlockSecret() {

    const password =
        document.getElementById("secretPassword").value;

    const result =
        document.getElementById("secretResult");

    // Change this password if you want.

    if (password === "kari2024") {

        result.textContent =
            "❤️ Hi mydear sexy baby Karistna, I taste you yesterday & today and daily. I wil sex you very much! 💍";

        celebrate();

    } else {

        result.textContent =
            "Wrong password! Try again, my love. 🥺";

    }

}


/* 7. PHOTO GALLERY */

function openImage(imageSource) {

    const viewer =
        document.getElementById("imageViewer");

    document.getElementById("fullImage").src =
        imageSource;

    viewer.style.display = "flex";

}

function closeImage() {

    document.getElementById("imageViewer").style.display =
        "none";

}

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeImage();

    }

});


/* 8. LOVE QUIZ */

const questions = [

    {
        question: "Who loves Karistna the most?",
        options: ["Arivagan", "Nobody", "Everyone"],
        answer: "Arivagan",
        message: "Correct! Arivagan loves you! ❤️"
    },

    {
        question: "When did our relationship begin?",
        options: ["20 October 2024", "21 December 2007", "27 november 2007"],
        answer: "20 October 2024",
        message: "Perfect! You remember our special day! 💕"
    },

    {
        question: "What is my favourite thing?",
        options: ["Money", "your mangos", "Sleeping"],
        answer: "your mangos",
        message: "Yes! Your mangos are my everything! 🥰"
    },

    {
        question: "How many times do I want to taste you?",
        options: ["One houndred", "One thousand", "infinity"],
        answer: "infinity",
        message: "Yaa, i want to taste you infinity times! 💍"
    }

];

let questionIndex = 0;

function loadQuestion() {

    const current = questions[questionIndex];

    document.getElementById("question").textContent =
        current.question;

    const optionsContainer =
        document.getElementById("quizOptions");

    optionsContainer.innerHTML = "";

    current.options.forEach(function(option) {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", function() {

            checkAnswer(option);

        });

        optionsContainer.appendChild(button);

    });

    document.getElementById("quizResult").textContent = "";

}

function checkAnswer(selectedAnswer) {

    const current = questions[questionIndex];

    const result =
        document.getElementById("quizResult");

    if (selectedAnswer === current.answer) {

        result.textContent = current.message;

    } else {

        result.textContent =
            "Oops! Try again, my love! 🥺";

    }

}

function nextQuestion() {

    questionIndex++;

    if (questionIndex >= questions.length) {

        questionIndex = 0;

    }

    loadQuestion();

}

loadQuestion();


/* 9. SURPRISE GIFT */

let giftOpened = false;

function openGift() {

    const icon = document.getElementById("giftIcon");

    const message = document.getElementById("giftMessage");

    if (giftOpened) {

        message.textContent =
            "I already get your all forever! ❤️";

        return;

    }

    giftOpened = true;

    icon.textContent = "💝";

    message.textContent =
        "Surprise! Your gift is my Thampi! I LOVE YOU KUTTI THANKACHCHI! ❤️";

    celebrate();

}


/* 10. FLOATING HEARTS */

function createParticle() {

    const container =
        document.getElementById("particles");

    const particle = document.createElement("span");

    const symbols = ["❤️", "💕", "💗", "✨", "🌹"];

    particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    particle.className = "particle";

    particle.style.left =
        Math.random() * 100 + "%";

    particle.style.fontSize =
        Math.random() * 20 + 12 + "px";

    const duration = Math.random() * 4 + 4;

    particle.style.animationDuration =
        duration + "s";

    container.appendChild(particle);

    setTimeout(function() {

        particle.remove();

    }, duration * 1000);

}

setInterval(createParticle, 600);


/* 11. CELEBRATION */

function celebrate() {

    for (let i = 0; i < 60; i++) {

        setTimeout(function() {

            createParticle();

        }, i * 40);

    }

}


/* 12. YES PROPOSAL */

function sayYes() {

    document.getElementById("celebration").style.display =
        "flex";

    document.getElementById("proposalAnswer").textContent =
        "You made my Wife! ❤️";

    celebrate();

}


/* 13. NO PROPOSAL */

function sayNo() {

    document.getElementById("proposalAnswer").textContent =
        "Aww Baby! 🥺 You are still very special to me. ❤️";

}


/* 14. CLOSE CELEBRATION */

function closeCelebration() {

    document.getElementById("celebration").style.display =
        "none";

}


/* 15. INITIAL WELCOME */

console.log("Welcome to Arivagan ❤️ Karistna");

console.log("Our love story started on 20 October 2024.");

console.log("Happy 26th Month Anniversary! ❤️");
