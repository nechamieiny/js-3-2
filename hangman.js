// ב
// המילה הסודית
const secretWord = "JavaScript";

// המילה המוסתרת
let hiddenWord = "";

// מספר הניחושים השגויים
let wrongGuesses = 0;
function start() {
    hiddenWord = "_".repeat(secretWord.length);
    render();
}
function renderWord() {
    document.body.innerHTML += `
        <p>${hiddenWord.split("").join(" ")}</p>
    `;
}
function renderImage() {
    document.body.innerHTML += `
        <img src="images/${wrongGuesses}.svg" alt="תמונת המשחק">
    `;
}
function renderKeyboard() {
    for (let i = 65; i <= 90; i++) {
        let letter = String.fromCharCode(i);

        document.body.innerHTML += `
            <button onclick="chooseLetter('${letter}')">
                ${letter}
            </button>
        `;
    }
}
function render() {
    document.body.innerHTML = "";

    renderImage();
    renderWord();

    if (hiddenWord !== secretWord && wrongGuesses < 7) {
        renderKeyboard();
    } else if (hiddenWord === secretWord) {
        document.body.innerHTML += "<h2>כל הכבוד! ניצחת!</h2>";
    } else {
        document.body.innerHTML += "<h2>המשחק נגמר! הפסדת!</h2>";
        document.body.innerHTML += `<p>המילה הייתה: ${secretWord}</p>`;
    }
}
function chooseLetter(letter) {
    letter = letter.toLowerCase();

    if (secretWord.toLowerCase().includes(letter)) {
        let newWord = "";

        for (let i = 0; i < secretWord.length; i++) {
            if (secretWord.charAt(i).toLowerCase() === letter) {
                newWord += secretWord.charAt(i);
            } else {
                newWord += hiddenWord.charAt(i);
            }
        }

        hiddenWord = newWord;
    } else {
        wrongGuesses++;
    }

    render();
}
start();