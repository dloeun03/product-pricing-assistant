// Assignment 1

let productName = "Apple AirPods Pro";

let costPerUnit = 180.00;
let basePrice = 249.99;
let discountRate = 0.10; // 10% discount
let salesTaxRate = 0.07; // 7% sales tax
let fixedMonthlyCosts = 5000;

let discountedPrice = basePrice * (1 - discountRate);

let finalPriceWithTax = discountedPrice * (1 + salesTaxRate);

let profitPerUnit = finalPriceWithTax - costPerUnit;

let breakEvenUnits = Math.ceil(fixedMonthlyCosts / profitPerUnit);

let isProfitablePerUnit = profitPerUnit > 0;

console.log("=== Product Pricing Assistant ===");

console.log("Product Name:", productName);

console.log(
  "Discounted Price (Before Tax): $" +
    discountedPrice.toFixed(2)
);

console.log(
  "Final Price With Tax: $" +
    finalPriceWithTax.toFixed(2)
);

console.log(
  "Profit Per Unit: $" +
    profitPerUnit.toFixed(2)
);

console.log(
  "Break-Even Units:",
  breakEvenUnits
);

console.log(
  "Is Profitable Per Unit:",
  isProfitablePerUnit
);