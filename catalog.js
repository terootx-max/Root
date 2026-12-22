"use strict";

// IDs stay stable across edits. Prices are in US cents.
const products = [
  { id: 1, name: "Silk Evening Gown", category: "clothing", color: "Black", cents: 249900 },
  { id: 2, name: "Premium Cotton Shirt", category: "clothing", color: "Ivory", cents: 89900 },
  { id: 3, name: "Luxury Sweater", category: "clothing", color: "Camel", cents: 129900 },
  { id: 4, name: "Tailored Blazer", category: "clothing", color: "Charcoal", cents: 179900 },
  { id: 5, name: "Designer Handbag", category: "accessories", color: "Chestnut", cents: 329900 },
  { id: 6, name: "Gold Chain Necklace", category: "accessories", color: "Gold", cents: 159900 },
  { id: 7, name: "Diamond Earrings", category: "accessories", color: "Diamond", cents: 499900 },
  { id: 8, name: "Silk Scarf", category: "accessories", color: "Espresso & ivory", cents: 59900 },
  { id: 9, name: "Designer Heels", category: "footwear", color: "Burgundy", cents: 189900 },
  { id: 10, name: "Leather Boots", category: "footwear", color: "Black", cents: 219900 },
  { id: 11, name: "Luxury Sneakers", category: "footwear", color: "Ivory", cents: 129900 },
  { id: 12, name: "Formal Dress Shoes", category: "footwear", color: "Chocolate", cents: 159900 },
  { id: 13, name: "Cashmere Coat", category: "outerwear", color: "Camel", cents: 429900 },
  { id: 14, name: "Wool Jacket", category: "outerwear", color: "Charcoal", cents: 249900 },
  { id: 15, name: "Trench Coat", category: "outerwear", color: "Sand", cents: 319900 },
  { id: 16, name: "Leather Jacket", category: "outerwear", color: "Black", cents: 359900 },
  { id: 17, name: "Performance Leggings", category: "activewear", color: "Charcoal", cents: 29900 },
  { id: 18, name: "Yoga Top", category: "activewear", color: "Sage", cents: 19900 },
  { id: 19, name: "Running Jacket", category: "activewear", color: "Cream", cents: 59900 },
  { id: 20, name: "Sports Bra", category: "activewear", color: "Forest", cents: 19900 },
  { id: 21, name: "Luxury Lingerie Set", category: "intimates", color: "Black", cents: 79900 },
  { id: 22, name: "Silk Camisole", category: "intimates", color: "Blush", cents: 39900 },
  { id: 23, name: "Premium Undergarments", category: "intimates", color: "Taupe", cents: 19900 },
  { id: 24, name: "Silk Robe", category: "intimates", color: "Champagne", cents: 59900 },
  { id: 25, name: "Designer Bikini", category: "swimwear", color: "Burgundy", cents: 69900 },
  { id: 26, name: "One-Piece Swimsuit", category: "swimwear", color: "Black", cents: 79900 },
  { id: 27, name: "Cover-Up Dress", category: "swimwear", color: "Ivory", cents: 59900 },
  { id: 28, name: "Luxury Beach Shorts", category: "swimwear", color: "Sage", cents: 49900 },
];

if (typeof module !== "undefined") module.exports = products;
