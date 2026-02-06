import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { Product } from "./models/Product.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { sortProducts } from "./utils/productSorter.js";

const products: Product[] = [
  new PhysicalProduct("PH-001", "Laptop", 1200, 2.5, 1),
  new PhysicalProduct("PH-002", "Towel", 25, 1.2, 12), // qualifies for bulk discount (qty >= 10)
  new DigitalProduct("DG-001", "E-Book", 15, 50),
  new DigitalProduct("DG-002", "Software License", 99.99, 5)
];

for (const p of products) {
  if (p instanceof PhysicalProduct) {
    p.applyBulkDiscount();
  }
}
// Display details and final price
console.log("=== Inventory List ===");
for (const p of products) {
  console.log(p.displayDetails());
  console.log(`Final Price (with tax rules): $${calculateTax(p).toFixed(2)}`);
  console.log("----");
}

// Sorting 
console.log("=== Sorted by Price ===");
for (const p of sortProducts(products, "price")) {
  console.log(`${p.getName()} - $${p.getPrice().toFixed(2)}`);
}

console.log("=== Sorted by Name ===");
for (const p of sortProducts(products, "name")) {
  console.log(`${p.getName()} - $${p.getPrice().toFixed(2)}`);
}