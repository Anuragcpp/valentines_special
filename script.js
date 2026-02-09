const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const buttons = document.querySelector(".buttons");
const gif = document.getElementById("gif");
const title = document.getElementById("title");

/* Place NO button initially to the right */
function setInitialNoPosition() {
    const containerRect = buttons.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    noBtn.style.left = `${containerRect.width / 2 + 40}px`;
    noBtn.style.top = `${(containerRect.height - btnRect.height) / 2}px`;
}

window.addEventListener("load", setInitialNoPosition);

/* Move NO button safely inside container */
function moveNoButton() {
    const containerRect = buttons.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const maxX = containerRect.width// - btnRect.width;
    const maxY = containerRect.height// - btnRect.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

/* YES click action */
// yesBtn.addEventListener("click", () => {
//    // title.textContent = "Yay!! 💖 I knew it!";
//     gif.src = "reresouses/yes.webp";
//     buttons.style.display = "none";
// });

const askGif = document.getElementById("askGif");
// const yesGif = document.getElementById("yesGif");
const cardText = document.getElementById("cardText");

yesBtn.addEventListener("click", () => {
    askGif.src = "resouses/yes.webp";
    cardText.textContent = "Yehh!!! knew It💖 , I Love you 3000 Kolbalish💖";
    buttons.style.display = "none";     // hide buttons
});

