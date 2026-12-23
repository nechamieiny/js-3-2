
// ב
// המילים למשחק
const words = [
    "JavaScript",
    "computer",
    "keyboard",
    "internet",
    "website",
    "program",
    "function",
    "variable",
    "browser",
    "developer"
];

const MILLISECONDS_IN_SECOND = 1000;

let secretWord = "";
let hiddenWord = "";
let wrongGuesses = 0;
let startDate;
let guessedLetters = [];

// התחלת משחק
function start() {
    if (words.length === 0) {
        document.body.innerHTML = "<h2>כל הכבוד! שיחקת בכל המילים!</h2>";
        return;
    }

    startDate = new Date();

    const randomIndex = Math.floor(Math.random() * words.length);
    secretWord = words.splice(randomIndex, 1)[0];

    hiddenWord = "_".repeat(secretWord.length);
    wrongGuesses = 0;
    guessedLetters = [];

    render();
}

// חישוב מספר השניות שעברו
function secondsFromDate(date) {
    const now = new Date();
    const difference = now - date;

    return Math.floor(difference / MILLISECONDS_IN_SECOND);
}

// הצגת משך המשחק
function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    if (minutes === 0 && remainingSeconds === 0) {
        return "0 שניות";
    }

    if (minutes === 0) {
        return remainingSeconds === 1 ? "שנייה" : `${remainingSeconds} שניות`;
    }

    if (remainingSeconds === 0) {
        return minutes === 1 ? "דקה" : `${minutes} דקות`;
    }

    const minutesText = minutes === 1 ? "דקה" : `${minutes} דקות`;
    const secondsText = remainingSeconds === 1 ? "שנייה" : `${remainingSeconds} שניות`;

    return `${minutesText} ו-${secondsText}`;
}

// הצגת המילה
function renderWord() {
    document.body.innerHTML += `
        <p>${hiddenWord.split("").join(" ")}</p>
    `;
}

// הצגת תמונת המשחק
function renderImage() {
    document.body.innerHTML += `
        <img src="images/${wrongGuesses}.svg" alt="תמונת המשחק">
    `;
}

// הצגת המקלדת
function renderKeyboard() {
    for (let i = 65; i <= 90; i++) {
        let letter = String.fromCharCode(i);
        let disabled = guessedLetters.includes(letter.toLowerCase());

        document.body.innerHTML += `
            <button
                onclick="chooseLetter('${letter}')"
                ${disabled ? "disabled" : ""}
            >
                ${letter}
            </button>
        `;
    }
}

// הצגת המשחק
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

    if (hiddenWord === secretWord || wrongGuesses >= 7) {
        if (words.length > 0) {
            document.body.innerHTML += `
                <button onclick="start()">משחק חדש</button>
            `;
        } else {
            document.body.innerHTML += "<p>כל הכבוד! שיחקת בכל המילים!</p>";
        }
    }
}

// בחירת אות
function chooseLetter(letter) {
    letter = letter.toLowerCase();

    if (guessedLetters.includes(letter)) {
        return;
    }

    guessedLetters.push(letter);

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

// הפעלת המשחק
start();
