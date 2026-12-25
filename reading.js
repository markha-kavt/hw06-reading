// reading.js - კითხვის ერთი კვირა
// პირველ დღეს 11 გვერდი, ყოველ დღე ერთით მეტი. მე-4 დღე დასვენებაა.

let sum = 0;       // წაკითხული გვერდების ჯამი
let bigDays = 0;   // დღეები, როცა 13-ზე მეტი გვერდი წავიკითხე
let readDays = 0;  // დღეები, როცა ვკითხულობდი

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  if (day === 4) {
    continue; // დასვენების დღე გამოვტოვოთ
  }

  sum += pages;
  readDays++;

  if (pages > 13) {
    bigDays++;
  }
}

// საშუალო ვითვლით ციკლის შემდეგ, კითხვის დღეებზე
const average = sum / readDays;

console.log("სულ წაკითხული გვერდები:", sum);
console.log("დღეები 13-ზე მეტი გვერდით:", bigDays);
console.log("საშუალო კითხვის დღეში:", average);

// 200-გვერდიანი წიგნი, დღეში 15 გვერდი
let bookPages = 0;
let bookDays = 0;

while (bookPages < 200) {
  bookPages += 15; // მნიშვნელობა იზრდება, ამიტომ ციკლი მთავრდება
  bookDays++;
}

console.log("200-გვერდიან წიგნს წავიკითხავ", bookDays, "დღეში");