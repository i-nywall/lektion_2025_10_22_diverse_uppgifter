// 1.
const book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  year: 1925,
};

// Uppgift 1: Skriv ut bokens titel och författare i konsolen.
console.log("Title:", book.title);
console.log("Author:", book.author);
// Uppgift 2: Ändra bokens år till 2024 och skriv ut det modifierade objektet.
book.year = 2024;
console.log("Updated book with year:", book);
// Uppgift 3: Lägg till en ny egenskap som heter "publisher" med ett valfritt värde, och skriv ut det uppdaterade objektet.
book.publisher = "Chas Academy";
console.log("Updated book with publisher:", book);
// Uppgift 4: Använd en "for...in"-loop för att skriva ut både egenskapsnamnen (nycklarna) och deras värden.
console.log("Properties and values:");
for (const key in book) {
  console.log(key, book[key]);
}
// alternative way using Object.entries()
for (const [key, value] of Object.entries(book)) {
  console.log(key, value);
}

// alternative way using forEach method
Object.entries(book).forEach(([key, value]) => {
  console.log(key, value);
});
