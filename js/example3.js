// 3. Skapa ett objekt "shoppingCart" med egenskapen "items" (en array av objekt).
// Varje objekt i arrayen ska representera en artikel med egenskaperna name och price.

const shoppingCart = {
  items: [
    { name: "Laptop", price: 900 },
    { name: "Phone", price: 500 },
    { name: "Headphones", price: 100 },
  ],
};

// Uppgift 1: Loopa genom arrayen av items och skriv ut namn och pris för varje artikel.
shoppingCart.items.forEach((item) => {
  console.log(`Name: ${item.name}, Price: ${item.price}`);
});

// Uppgift 2: Beräkna det totala priset för alla artiklar och skriv ut resultatet.
const total = shoppingCart.items.reduce((sum, item) => sum + item.price, 0);
console.log(`Total price: ${total}`);
