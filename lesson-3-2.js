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