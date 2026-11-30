const types = ["Teddy", "Car", "Train", "Puzzle", "Doll", "Ball"];
const categories = ["Soft Toys", "Vehicles", "Educational"];

export const products = Array.from({ length: 5000 }, (_, i) => ({
  id: i + 1,
  name: `${types[i % 6]} ${i + 1}`,
  price: ((i * 37) % 2000) + 99,
  category: categories[i % 3],
}));

export function slowFilter(list, query, maxPrice) {
  console.log("🧮 Filtering 5000 products...");
  const start = performance.now();
  while (performance.now() - start < 300) {}

  const matched = list
    .filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) &&
        p.price <= maxPrice,
    )
    .sort((a, b) => a.price - b.price);

  return { count: matched.length, items: matched.slice(0, 10) };
}
