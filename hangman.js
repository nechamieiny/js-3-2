
// ב
// המילה הסודית
const secretWord = "JavaScript";

// המילה המוסתרת
let hiddenWord = "";

// מספר הניחושים השגויים
let wrongGuesses = 0;

// זמן תחילת המשחק
let startDate;

function start() {
    startDate = new Date();

    hiddenWord = "_".repeat(secretWord.length);
    wrongGuesses = 0;

    render();
}

function secondsFromDate(date) {
    const now = new Date();
    const difference = now - date;

    return Math.floor(difference / 1000);
}

function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes === 0 && remainingSeconds === 0) {
        return "0 שניות";
    }

    if (minutes === 0) {
        return `${remainingSeconds} שניות`;
    }

    if (remainingSeconds === 0) {
        return minutes === 1 ? "דקה" : `${minutes} דקות`;
    }

    const minutesText = minutes === 1 ? "דקה" : `${minutes} דקות`;

    return `${minutesText} ו-${remainingSeconds} שניות`;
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
        document.body.innerHTML += `<p>משך המשחק: ${formatDuration(secondsFromDate(startDate))}</p>`;
    } else {
        document.body.innerHTML += "<h2>המשחק נגמר! הפסדת!</h2>";
        document.body.innerHTML += `<p>המילה הייתה: ${secretWord}</p>`;
        document.body.innerHTML += `<p>משך המשחק: ${formatDuration(secondsFromDate(startDate))}</p>`;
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

// בדיקת משך זמן
console.log(formatDuration(40));
console.log(formatDuration(60));
console.log(formatDuration(70));
console.log(formatDuration(120));
console.log(formatDuration(125));

start();
