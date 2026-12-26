// reading.js - a week of reading
// Day 1: 11 pages, every next day 1 page more. Day 4 is a rest day.
let sum = 0;
let bigDays = 0;
let readingDays = 0;

for (let day = 1; day <= 7; day++) {
  const pages = 10 + day;

  if (day === 4) {
    console.log(`Day ${day}: rest day`);
    continue;
  }

  sum += pages;
  readingDays++;

  if (pages > 13) {
    bigDays++;
  }

  console.log(`Day ${day}: ${pages} pages, total ${sum}`);
}

const average = sum / readingDays;
console.log(`Total pages: ${sum}`);
console.log(`Days with more than 13 pages: ${bigDays}`);
console.log(`Average per reading day: ${average}`);

// 200-page book, 15 pages a day
const bookPages = 200;
const pagesPerDay = 15;
let pagesRead = 0;
let bookDays = 0;

while (pagesRead < bookPages) {
  pagesRead += pagesPerDay;
  bookDays++;
}

console.log(`A ${bookPages}-page book at ${pagesPerDay} pages a day takes ${bookDays} days.`);