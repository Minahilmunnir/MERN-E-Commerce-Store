import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "./models/categoryModel.js";
import Product from "./models/productModel.js";

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/huxnStore";

const categories = [
  { name: "Electronics" },
  { name: "Clothing" },
  { name: "Footwear" },
  { name: "Accessories" },
  { name: "Home & Living" },
  { name: "Sports" },
  { name: "Beauty" },
  { name: "Books" },
];

// Using picsum.photos with fixed seed IDs — always available, no auth
// Format: https://picsum.photos/seed/<keyword>/600/400
const products = [
  // ── Electronics ──────────────────────────────────────────────────
  {
    name: "Apple iPhone 15 Pro",
    brand: "Apple", categoryName: "Electronics",
    price: 999, countInStock: 25, quantity: 25, rating: 4.8, numReviews: 214,
    description: "Titanium design, A17 Pro chip, and 48MP main camera for stunning photos and videos.",
    image: "/images/Apple iPhone 15 Pro.jpg",
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung", categoryName: "Electronics",
    price: 1199, countInStock: 18, quantity: 18, rating: 4.7, numReviews: 189,
    description: "Built-in S Pen, 200MP camera, and Snapdragon 8 Gen 3 processor.",
    image: "/images/Samsung Galaxy S24 Ultra.jpg",
  },
  {
    name: "Sony WH-1000XM5 Headphones",
    brand: "Sony", categoryName: "Electronics",
    price: 349, countInStock: 40, quantity: 40, rating: 4.9, numReviews: 342,
    description: "Industry-leading noise cancellation with 30-hour battery and crystal-clear call quality.",
    image: "/images/Sony WH-1000XM5 Headphones.jpg",
  },
  {
    name: "MacBook Pro 14-inch M3",
    brand: "Apple", categoryName: "Electronics",
    price: 1999, countInStock: 12, quantity: 12, rating: 4.9, numReviews: 278,
    description: "Supercharged by M3 chip delivering incredible performance for creative professionals.",
    image: "/images/MacBook Pro 14-inch M3.jpg",
  },
  {
    name: "iPad Pro 12.9-inch",
    brand: "Apple", categoryName: "Electronics",
    price: 1099, countInStock: 20, quantity: 20, rating: 4.7, numReviews: 156,
    description: "M2 chip, Liquid Retina XDR display, and all-day battery for the ultimate iPad experience.",
    image: "/images/iPad Pro 12.9-inch.jpg",
  },
  {
    name: "Samsung 4K Smart TV 55\"",
    brand: "Samsung", categoryName: "Electronics",
    price: 799, countInStock: 15, quantity: 15, rating: 4.6, numReviews: 203,
    description: "Crystal UHD 4K with Dynamic Crystal Color and Alexa built-in.",
    image: "/images/Samsung 4K Smart TV 55.jpg",
  },
  {
    name: "DJI Mini 4 Pro Drone",
    brand: "DJI", categoryName: "Electronics",
    price: 759, countInStock: 10, quantity: 10, rating: 4.8, numReviews: 98,
    description: "Ultra-light 249g drone with 4K HDR video and 34-minute flight time.",
    image: "/images/DJI Mini 4 Pro Drone.jpg",
  },
  {
    name: "Canon EOS R6 Mark II",
    brand: "Canon", categoryName: "Electronics",
    price: 2499, countInStock: 8, quantity: 8, rating: 4.9, numReviews: 67,
    description: "Full-frame mirrorless with 40fps burst, 6K RAW video, and advanced autofocus.",
    image: "/images/Canon EOS R6 Mark II.jpg",
  },

  // ── Clothing ──────────────────────────────────────────────────────
  {
    name: "Classic White Oxford Shirt",
    brand: "Ralph Lauren", categoryName: "Clothing",
    price: 89, countInStock: 60, quantity: 60, rating: 4.5, numReviews: 124,
    description: "Timeless Oxford shirt in premium cotton with a classic fit for any occasion.",
    image: "/images/Classic White Oxford Shirt.jpg",
  },
  {
    name: "Slim Fit Denim Jeans",
    brand: "Levi's", categoryName: "Clothing",
    price: 69, countInStock: 80, quantity: 80, rating: 4.6, numReviews: 289,
    description: "511 Slim Fit jeans with stretch denim for comfort and everyday style.",
    image: "/images/Slim Fit Denim Jeans.jpg",
  },
  {
    name: "Merino Wool Sweater",
    brand: "Everlane", categoryName: "Clothing",
    price: 120, countInStock: 35, quantity: 35, rating: 4.7, numReviews: 87,
    description: "Ultra-soft merino wool crew neck, naturally temperature-regulating and odor-resistant.",
    image: "/images/Merino Wool Sweater.jpg",
  },
  {
    name: "Leather Bomber Jacket",
    brand: "Zara", categoryName: "Clothing",
    price: 199, countInStock: 22, quantity: 22, rating: 4.4, numReviews: 61,
    description: "Genuine leather bomber with ribbed cuffs, zip closure, and quilted lining.",
    image: "/images/Leather Bomber Jacket.jpg",
  },
  {
    name: "Floral Summer Dress",
    brand: "H&M", categoryName: "Clothing",
    price: 45, countInStock: 55, quantity: 55, rating: 4.5, numReviews: 178,
    description: "Lightweight floral dress with a relaxed fit, perfect for warm weather outings.",
    image: "/images/Floral Summer Dress.jpg",
  },
  {
    name: "Essential Hoodie",
    brand: "Nike", categoryName: "Clothing",
    price: 65, countInStock: 90, quantity: 90, rating: 4.6, numReviews: 412,
    description: "Soft fleece pullover hoodie with kangaroo pocket, ideal for workouts and casual wear.",
    image: "/images/Essential Hoodie.jpg",
  },
  {
    name: "Tailored Wool Blazer",
    brand: "Hugo Boss", categoryName: "Clothing",
    price: 349, countInStock: 18, quantity: 18, rating: 4.7, numReviews: 45,
    description: "Premium wool-blend slim blazer, perfect for business and formal occasions.",
    image: "/images/Tailored Wool Blazer.jpg",
  },
  {
    name: "Graphic Print T-Shirt",
    brand: "Supreme", categoryName: "Clothing",
    price: 55, countInStock: 100, quantity: 100, rating: 4.3, numReviews: 203,
    description: "100% cotton graphic tee with bold print, relaxed fit and crew neck.",
    image: "/images/Graphic Print T-Shirt.jpg",
  },

  // ── Footwear ──────────────────────────────────────────────────────
  {
    name: "Nike Air Max 270",
    brand: "Nike", categoryName: "Footwear",
    price: 150, countInStock: 45, quantity: 45, rating: 4.7, numReviews: 534,
    description: "270-degree Max Air unit for all-day comfort and a bold modern look.",
    image: "/images/Nike Air Max 270.jpg",
  },
  {
    name: "Adidas Ultraboost 23",
    brand: "Adidas", categoryName: "Footwear",
    price: 190, countInStock: 38, quantity: 38, rating: 4.8, numReviews: 387,
    description: "Boost midsole technology for incredible energy return and premium comfort.",
    image: "/images/Adidas Ultraboost 23.jpg",
  },
  {
    name: "Timberland 6-Inch Boots",
    brand: "Timberland", categoryName: "Footwear",
    price: 198, countInStock: 30, quantity: 30, rating: 4.6, numReviews: 219,
    description: "Iconic waterproof leather boots with rubber lug outsole for outdoor adventures.",
    image: "/images/Birkenstock Arizona Sandals.jpg",
  },
  {
    name: "Converse Chuck Taylor High Top",
    brand: "Converse", categoryName: "Footwear",
    price: 65, countInStock: 75, quantity: 75, rating: 4.5, numReviews: 678,
    description: "The original canvas high-top sneaker — a timeless classic.",
    image: "/images/Converse Chuck Taylor High Top.jpg",
  },
  {
    name: "Vans Old Skool Sneakers",
    brand: "Vans", categoryName: "Footwear",
    price: 70, countInStock: 60, quantity: 60, rating: 4.6, numReviews: 445,
    description: "The iconic side-stripe canvas sneaker, available in dozens of colorways.",
    image: "/images/Vans Old Skool Sneakers.jpg",
  },
  {
    name: "New Balance 990v6",
    brand: "New Balance", categoryName: "Footwear",
    price: 185, countInStock: 25, quantity: 25, rating: 4.8, numReviews: 156,
    description: "Made in USA with ENCAP midsole cushioning and premium pigskin suede upper.",
    image: "/images/New Balance 990v6.jpg",
  },
  {
    name: "Birkenstock Arizona Sandals",
    brand: "Birkenstock", categoryName: "Footwear",
    price: 110, countInStock: 50, quantity: 50, rating: 4.7, numReviews: 321,
    description: "Classic two-strap sandal with contoured cork footbed that molds to your foot.",
    image: "/images/Birkenstock Arizona Sandals.jpg",
  },
  {
    name: "Chelsea Leather Boots",
    brand: "Dr. Martens", categoryName: "Footwear",
    price: 160, countInStock: 28, quantity: 28, rating: 4.5, numReviews: 143,
    description: "Classic Chelsea boots in smooth leather with elastic side panels.",
    image: "/images/Chelsea Leather Boots.jpg",
  },

  // ── Accessories ───────────────────────────────────────────────────
  {
    name: "Ray-Ban Wayfarer Sunglasses",
    brand: "Ray-Ban", categoryName: "Accessories",
    price: 154, countInStock: 40, quantity: 40, rating: 4.7, numReviews: 298,
    description: "Iconic Wayfarer frame with polarized lenses and 100% UV protection.",
    image: "/images/Ray-Ban Wayfarer Sunglasses.jpg",
  },
  {
    name: "Apple Watch Series 9",
    brand: "Apple", categoryName: "Accessories",
    price: 399, countInStock: 30, quantity: 30, rating: 4.8, numReviews: 412,
    description: "S9 chip, brighter display, and new double tap gesture.",
    image: "/images/Apple Watch Series 9.jpg",
  },
  {
    name: "Leather Bifold Wallet",
    brand: "Bellroy", categoryName: "Accessories",
    price: 79, countInStock: 65, quantity: 65, rating: 4.6, numReviews: 187,
    description: "Slim leather wallet with RFID protection, holds up to 12 cards.",
    image: "/images/Leather Bifold Wallet.jpg",
  },
  {
    name: "Canvas Backpack",
    brand: "Herschel", categoryName: "Accessories",
    price: 60, countInStock: 55, quantity: 55, rating: 4.5, numReviews: 234,
    description: "Classic 22L backpack with laptop sleeve and signature striped liner.",
    image: "/images/Canvas Backpack.jpg",
  },
  {
    name: "Minimalist Leather Belt",
    brand: "Gucci", categoryName: "Accessories",
    price: 290, countInStock: 20, quantity: 20, rating: 4.6, numReviews: 78,
    description: "Smooth leather belt with polished GG buckle — a refined wardrobe staple.",
    image: "/images/Minimalist Leather Belt.jpg",
  },
  {
    name: "Casio G-Shock Watch",
    brand: "Casio", categoryName: "Accessories",
    price: 99, countInStock: 45, quantity: 45, rating: 4.7, numReviews: 356,
    description: "Shock-resistant digital watch with 200m water resistance and solar power.",
    image: "/images/Casio G-Shock Watch.jpg",
  },

  // ── Home & Living ─────────────────────────────────────────────────
  {
    name: "Ceramic Pour-Over Coffee Set",
    brand: "Fellow", categoryName: "Home & Living",
    price: 68, countInStock: 35, quantity: 35, rating: 4.8, numReviews: 112,
    description: "Handcrafted ceramic pour-over dripper and carafe for a perfect artisan brew.",
    image: "/images/Ceramic Pour-Over Coffee Set.jpg",
  },
  {
    name: "Bamboo Cutting Board Set",
    brand: "OXO", categoryName: "Home & Living",
    price: 45, countInStock: 50, quantity: 50, rating: 4.5, numReviews: 167,
    description: "Set of 3 bamboo cutting boards with juice groove and non-slip feet.",
    image: "/images/Bamboo Cutting Board Set.jpg",
  },
  {
    name: "Scented Soy Candle",
    brand: "Yankee Candle", categoryName: "Home & Living",
    price: 28, countInStock: 80, quantity: 80, rating: 4.6, numReviews: 289,
    description: "Hand-poured soy wax candle with vanilla and sandalwood, 60-hour burn time.",
    image: "/images/Scented Soy Candle.jpg",
  },
  {
    name: "Ergonomic Office Chair",
    brand: "Herman Miller", categoryName: "Home & Living",
    price: 1495, countInStock: 8, quantity: 8, rating: 4.9, numReviews: 89,
    description: "Aeron chair with PostureFit SL support and fully adjustable lumbar.",
    image: "/images/Ergonomic Office Chair.jpg",
  },
  {
    name: "Linen Throw Pillow Set",
    brand: "IKEA", categoryName: "Home & Living",
    price: 39, countInStock: 70, quantity: 70, rating: 4.4, numReviews: 143,
    description: "Set of 2 natural linen throw pillows with removable covers, 18x18 inch.",
    image: "/images/Linen Throw Pillow Set.jpg",
  },
  {
    name: "Stainless Steel Water Bottle",
    brand: "Hydro Flask", categoryName: "Home & Living",
    price: 45, countInStock: 90, quantity: 90, rating: 4.8, numReviews: 567,
    description: "32oz insulated bottle — keeps drinks cold 24h and hot 12h.",
    image: "/images/Stainless Steel Water Bottle.jpg",
  },

  // ── Sports ────────────────────────────────────────────────────────
  {
    name: "Yoga Mat Pro",
    brand: "Lululemon", categoryName: "Sports",
    price: 88, countInStock: 45, quantity: 45, rating: 4.7, numReviews: 234,
    description: "Non-slip 5mm thick yoga mat with natural rubber base and polyurethane top.",
    image: "/images/Yoga Mat Pro.jpg",
  },
  {
    name: "Adjustable Dumbbells Set",
    brand: "Bowflex", categoryName: "Sports",
    price: 299, countInStock: 20, quantity: 20, rating: 4.8, numReviews: 178,
    description: "Adjustable 5–52.5 lbs with quick dial system — replaces 15 sets.",
    image: "/images/Adjustable Dumbbells Set.jpg",
  },
  {
    name: "Running Water Bottle Belt",
    brand: "Nathan", categoryName: "Sports",
    price: 35, countInStock: 55, quantity: 55, rating: 4.4, numReviews: 98,
    description: "Hands-free running belt with two 10oz flasks and expandable pocket.",
    image: "/images/Running Water Bottle Belt.jpg",
  },
  {
    name: "Road Bike Helmet",
    brand: "Giro", categoryName: "Sports",
    price: 150, countInStock: 25, quantity: 25, rating: 4.6, numReviews: 87,
    description: "Lightweight helmet with 25 wind-tunnel vents and MIPS protection.",
    image: "/images/Road Bike Helmet.jpg",
  },
  {
    name: "Resistance Bands Set",
    brand: "TheraBand", categoryName: "Sports",
    price: 29, countInStock: 100, quantity: 100, rating: 4.5, numReviews: 345,
    description: "Set of 5 resistance bands in varying tensions for strength training and yoga.",
    image: "/images/Resistance Bands Set.jpg",
  },
  {
    name: "Tennis Racket Pro",
    brand: "Wilson", categoryName: "Sports",
    price: 189, countInStock: 18, quantity: 18, rating: 4.7, numReviews: 67,
    description: "Pro Staff 97 v14 with braided graphite construction for precise control.",
    image: "/images/Tennis Racket Pro.jpg",
  },

  // ── Beauty ────────────────────────────────────────────────────────
  {
    name: "Vitamin C Serum",
    brand: "The Ordinary", categoryName: "Beauty",
    price: 22, countInStock: 120, quantity: 120, rating: 4.6, numReviews: 567,
    description: "15% Vitamin C with hyaluronic acid — brightens skin and reduces hyperpigmentation.",
    image: "/images/Vitamin C Serum.jpg",
  },
  {
    name: "Jade Facial Roller",
    brand: "Mount Lai", categoryName: "Beauty",
    price: 38, countInStock: 75, quantity: 75, rating: 4.5, numReviews: 234,
    description: "100% jade facial roller for reducing puffiness and improving circulation.",
    image: "/images/Jade Facial Roller.jpg",
  },
  {
    name: "Rose Gold Makeup Brush Set",
    brand: "Sigma Beauty", categoryName: "Beauty",
    price: 59, countInStock: 50, quantity: 50, rating: 4.7, numReviews: 189,
    description: "12-piece professional brush set with synthetic bristles and rose gold ferrules.",
    image: "/images/Rose Gold Makeup Brush Set.jpg",
  },
  {
    name: "Argan Oil Hair Treatment",
    brand: "Moroccanoil", categoryName: "Beauty",
    price: 44, countInStock: 60, quantity: 60, rating: 4.8, numReviews: 312,
    description: "Nourishing argan oil that smooths frizz, adds shine, and speeds drying.",
    image: "/images/Argan Oil Hair Treatment.jpg",
  },

  // ── Books ─────────────────────────────────────────────────────────
  {
    name: "Atomic Habits",
    brand: "James Clear", categoryName: "Books",
    price: 18, countInStock: 200, quantity: 200, rating: 4.9, numReviews: 1204,
    description: "The #1 NYT bestseller on building good habits and mastering daily routines.",
    image: "/images/Atomic Habits.jpg",
  },
  {
    name: "The Psychology of Money",
    brand: "Morgan Housel", categoryName: "Books",
    price: 16, countInStock: 180, quantity: 180, rating: 4.8, numReviews: 876,
    description: "19 stories exploring timeless lessons on wealth, greed, and happiness.",
    image: "/images/The Psychology of Money.jpg",
  },
  {
    name: "Deep Work",
    brand: "Cal Newport", categoryName: "Books",
    price: 15, countInStock: 150, quantity: 150, rating: 4.7, numReviews: 543,
    description: "Rules for focused success in a distracted world.",
    image: "/images/Deep Work.jpg",
  },
  {
    name: "The Alchemist",
    brand: "Paulo Coelho", categoryName: "Books",
    price: 14, countInStock: 250, quantity: 250, rating: 4.7, numReviews: 2341,
    description: "A magical story about following your dreams — a worldwide phenomenon.",
    image: "/images/The Alchemist.jpg",
  },
];

// ─── Seed ────────────────────────────────────────────────────────────────────
const seedDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log("🗑️  Cleared existing data");

    const createdCategories = await Category.insertMany(categories);
    console.log(`📁 Created ${createdCategories.length} categories`);

    const categoryMap = {};
    createdCategories.forEach((cat) => { categoryMap[cat.name] = cat._id; });

    const productsWithCategory = products.map(({ categoryName, ...rest }) => ({
      ...rest,
      category: categoryMap[categoryName],
    }));

    const created = await Product.insertMany(productsWithCategory);
    console.log(`🛍️  Created ${created.length} products`);
    console.log("\n✨ Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding failed:", error.message);
    process.exit(1);
  }
};

seedDB();
