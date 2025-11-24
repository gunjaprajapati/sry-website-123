function createEmoji() {
    const emoji = document.createElement("div");
    emoji.classList.add("float");

    const arr = ["💗", "🌸", "🧸", "✨", "💕"];
    emoji.innerHTML = arr[Math.floor(Math.random() * arr.length)];

    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.fontSize = (20 + Math.random() * 20) + "px";
    emoji.style.position = "fixed";

    emoji.style.top = "100vh";
    emoji.style.animation = "fly 5s linear";

    document.body.appendChild(emoji);

    setTimeout(() => emoji.remove(), 5000);
}

setInterval(createEmoji, 400);

