const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const result = document.getElementById("result");
const music = document.getElementById("bgMusic");

/* YES Button */

yesBtn.addEventListener("click", () => {

    if (music) {
        music.play().catch(() => {});
    }

    result.innerHTML = `
    <h2>💖 YAYYYY! 💖</h2>

    <p>Thank You BAVA ❤️</p>

    <p>Aaj ka din meri life ke sabse beautiful days me se ek ban gaya. 🌹✨</p>

    <p>Thank you for being such a wonderful part of my life. ❤️</p>

    <p>🥰 Forever starts with a simple YES. 🥰</p>
    `;

    createHearts(50);
});

/* NO Button Runs Away */

function moveButton() {

    alert("😅 Oops! NO option remove kar dete hain 😁\nPlease YES click karo ❤️");

    const maxX = window.innerWidth - 180;
    const maxY = window.innerHeight - 100;

    noBtn.style.position = "fixed";
    noBtn.style.left = Math.random() * maxX + "px";
    noBtn.style.top = Math.random() * maxY + "px";
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

/* Floating Hearts */

function createHearts(count) {

    const emojis = ["❤️", "💖", "💕", "💘", "🌹", "✨"];

    for (let i = 0; i < count; i++) {

        const heart = document.createElement("div");
        heart.classList.add("heart");

        heart.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (20 + Math.random() * 20) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }
}

/* Auto Sparkles */

setInterval(() => {
    createHearts(5);
}, 3000);