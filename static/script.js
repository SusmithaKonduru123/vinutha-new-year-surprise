// Floating Hearts and Stars

const floatingArea = document.getElementById("floatingElements");

const symbols = ["❤️", "💗", "💕", "✨", "⭐", "🌸"];

function createFloatingItem() {

    if (!floatingArea) return;

    const item = document.createElement("span");

    item.className = "floating-item";

    item.innerHTML = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    item.style.left = Math.random() * 100 + "vw";

    item.style.fontSize = (15 + Math.random() * 25) + "px";

    item.style.animationDuration = (5 + Math.random() * 7) + "s";

    floatingArea.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 12000);
}

if (floatingArea) {
    setInterval(createFloatingItem, 500);
}


// Navigate to Friendship Message

function goToMessage() {
    window.location.href = "/message";
}


// Open Friendship Letter

function openLetter() {

    const cover = document.getElementById("letterCover");

    const letter = document.getElementById("friendshipLetter");

    const music = document.getElementById("backgroundMusic");

    if (cover && letter) {

        cover.classList.add("cover-open");

        setTimeout(() => {

            cover.style.display = "none";

            letter.classList.add("show-letter");

        }, 1000);
    }

    // Start Background Music

if (music) {
        music.volume = 0.7;

        music.play()
            .then(() => {
                console.log("Music started successfully!");
            })
            .catch(error => {
                console.log("Music error:", error);
            });

    }
}