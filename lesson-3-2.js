// א1
const months = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];

const days = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

function formatHebrewDate(date) {
    return `${days[date.getDay()]}, ${date.getDate()} ב${months[date.getMonth()]} ${date.getFullYear()}`;
}
function addDays(date, count) {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + count);
    return newDate;
}
function isWeekend(date) {
    return date.getDay() === 5 || date.getDay() === 6;
}
const today = new Date();

console.log(formatHebrewDate(today));

const futureDate = addDays(today, 30);

console.log(formatHebrewDate(futureDate));
console.log(isWeekend(futureDate));

console.log(formatHebrewDate(today));
// א2


// א2

// 1. הוספה
// השערה: הרשימה תתחיל במים ותסתיים בגבינה.
const list = ["חלב", "לחם", "ביצים"];

list.push("גבינה");
list.unshift("מים");

console.log(list.join(", "));


// 2. הוצאה
// השערה: יוצגו הפריטים גבינה ומים בתור הפריטים שהוצאנו,
// והרשימה שתישאר תהיה חלב, לחם, ביצים.
const lastItem = list.pop();
const firstItem = list.shift();

console.log("הפריט האחרון שהוצאנו:", lastItem);
console.log("הפריט הראשון שהוצאנו:", firstItem);
console.log("הרשימה שנשארה:", list);


// 3. פעולות באמצע המערך
// השערה: לחם יימחק ושוקולד יתווסף אחרי ביצים.
const breadIndex = list.indexOf("לחם");

if (breadIndex !== -1) {
    list.splice(breadIndex, 1);
}

const eggsIndex = list.indexOf("ביצים");
list.splice(eggsIndex + 1, 0, "שוקולד");

console.log("אחרי השינויים:", list);


// 4. יצירת מערכים חדשים
// השערה: sortedList יהיה ממוין ו-reversedList יהיה הפוך.
// הוספת פריט ל-copy תשנה רק אותו ולא את list.
const sortedList = list.toSorted();
const reversedList = list.toReversed();
const copy = [...list];

copy.push("עוגה");

console.log("רשימה ממוינת:", sortedList);
console.log("רשימה הפוכה:", reversedList);
console.log("אורך הרשימה המקורית:", list.length);
console.log("אורך העותק:", copy.length);


// 5. החלפת פריט בלי לשנות את המערך המקורי
// השערה: changedList יכיל קפה במקום הפריט הראשון,
// אבל list יישאר ללא שינוי.
const changedList = list.with(0, "קפה");

console.log("הרשימה המקורית:", list);
console.log("הרשימה החדשה:", changedList);


// 6. פונקציה שמחזירה מערך חדש
// השערה: shopping יכיל חלב ולחם,
// וכל קריאה לפונקציה תחזיר מערך חדש.
function addItem(items, item) {
    return [...items, item];
}

let shopping = [];

shopping = addItem(shopping, "חלב");
shopping = addItem(shopping, "לחם");

console.log("רשימת הקניות:", shopping);
