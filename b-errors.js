
// ב

// 1. concat מחזירה מערך חדש, לכן צריך let כדי לאפשר השמה מחדש.
let fruits = ["בננה", "תפוח", "ענבים"];
fruits = fruits.concat(["תות"]);

// 2. האורך של מערך נבדק באמצעות length.
console.log("יש " + fruits.length + " פירות");

// 3. toSorted יוצרת מערך ממוין חדש ולא משנה את המערך המקורי.
const sortedFruits = fruits.toSorted();
console.log(sortedFruits);
console.log(fruits);

// 4. פיזור יוצר עותק חדש של המערך ולא הפניה לאותו מערך.
const backup = [...fruits];
backup.push("אפרסק");

console.log("במקור יש " + fruits.length + " פירות");

// 5. משתמשים ב-< ולא ב-<= כדי לא להגיע לאינדקס שאינו קיים.
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}
