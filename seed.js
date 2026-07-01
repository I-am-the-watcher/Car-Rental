// seed.js
// Run with: node seed.js
// Connects to MongoDB and inserts dummy car rental data.

require("dotenv").config();
const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error("MONGODB_URI is missing. Add it to your .env file.");
  process.exit(1);
}

const client = new MongoClient(uri);

const cars = [
  {
    model: "Toyota Corolla",
    brand: "Toyota",
    year: 2023,
    category: "Sedan",
    image: "https://images.unsplash.com/photo-1623869675184-fc1ce4e8d11d",
    features: ["Automatic", "5 Seats", "Bluetooth", "Air Conditioning", "Backup Camera"],
    pricing: { daily: 35, weekly: 210, monthly: 750 },
    available: true
  },
  {
    model: "Honda Civic",
    brand: "Honda",
    year: 2022,
    category: "Sedan",
    image: "https://images.unsplash.com/photo-1606016159991-8b5d5f5e0c1e",
    features: ["Manual", "5 Seats", "Sunroof", "Apple CarPlay", "Cruise Control"],
    pricing: { daily: 32, weekly: 190, monthly: 700 },
    available: true
  },
  {
    model: "BMW X5",
    brand: "BMW",
    year: 2023,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e",
    features: ["Automatic", "7 Seats", "Leather Seats", "Panoramic Roof", "AWD", "Navigation"],
    pricing: { daily: 95, weekly: 600, monthly: 2200 },
    available: true
  },
  {
    model: "Ford Mustang",
    brand: "Ford",
    year: 2023,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8",
    features: ["Automatic", "4 Seats", "Convertible", "Premium Sound", "Sport Mode"],
    pricing: { daily: 120, weekly: 750, monthly: 2800 },
    available: false
  },
  {
    model: "Tesla Model 3",
    brand: "Tesla",
    year: 2024,
    category: "Electric",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89",
    features: ["Autopilot", "5 Seats", "Touchscreen", "Fast Charging", "Heated Seats"],
    pricing: { daily: 85, weekly: 520, monthly: 1900 },
    available: true
  },
  {
    model: "Jeep Wrangler",
    brand: "Jeep",
    year: 2022,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935",
    features: ["4x4", "5 Seats", "Removable Roof", "Off-road Tires", "Manual"],
    pricing: { daily: 70, weekly: 430, monthly: 1600 },
    available: true
  },
  {
    model: "Chevrolet Spark",
    brand: "Chevrolet",
    year: 2021,
    category: "Economy",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d",
    features: ["Manual", "4 Seats", "Compact", "Fuel Efficient"],
    pricing: { daily: 22, weekly: 130, monthly: 480 },
    available: true
  },
  {
    model: "Mercedes-Benz E-Class",
    brand: "Mercedes-Benz",
    year: 2023,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
    features: ["Automatic", "5 Seats", "Massage Seats", "Ambient Lighting", "Premium Sound"],
    pricing: { daily: 110, weekly: 700, monthly: 2600 },
    available: true
  },
  // Add these 12 cars to your existing cars array in seed.js

  {
    model: "Audi A4",
    brand: "Audi",
    year: 2023,
    category: "Sedan",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6",
    features: ["Automatic", "5 Seats", "Leather Seats", "Navigation", "Heated Seats"],
    pricing: { daily: 90, weekly: 560, monthly: 2000 },
    available: true
  },
  {
    model: "Nissan Altima",
    brand: "Nissan",
    year: 2022,
    category: "Sedan",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24",
    features: ["Automatic", "5 Seats", "Bluetooth", "Backup Camera", "Cruise Control"],
    pricing: { daily: 38, weekly: 230, monthly: 820 },
    available: true
  },
  {
    model: "Range Rover Sport",
    brand: "Land Rover",
    year: 2023,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1519245659620-e859806a8d3b",
    features: ["Automatic", "5 Seats", "AWD", "Panoramic Roof", "Leather Seats", "Navigation"],
    pricing: { daily: 150, weekly: 950, monthly: 3500 },
    available: true
  },
  {
    model: "Hyundai Tucson",
    brand: "Hyundai",
    year: 2023,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1612825173281-9a193378527e",
    features: ["Automatic", "5 Seats", "Apple CarPlay", "Lane Assist", "Backup Camera"],
    pricing: { daily: 55, weekly: 330, monthly: 1200 },
    available: false
  },
  {
    model: "Porsche 911",
    brand: "Porsche",
    year: 2024,
    category: "Sports",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    features: ["Automatic", "2 Seats", "Sport Chrono", "Bose Sound", "Sport Exhaust"],
    pricing: { daily: 250, weekly: 1600, monthly: 5800 },
    available: true
  },
  {
    model: "Volkswagen Golf",
    brand: "Volkswagen",
    year: 2022,
    category: "Hatchback",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d",
    features: ["Manual", "5 Seats", "Bluetooth", "USB Ports", "Fuel Efficient"],
    pricing: { daily: 28, weekly: 165, monthly: 600 },
    available: true
  },
  {
    model: "Kia Sportage",
    brand: "Kia",
    year: 2023,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1617469767053-d3b523a0b982",
    features: ["Automatic", "5 Seats", "Sunroof", "Heated Seats", "Android Auto"],
    pricing: { daily: 50, weekly: 300, monthly: 1100 },
    available: true
  },
  {
    model: "Tesla Model Y",
    brand: "Tesla",
    year: 2024,
    category: "Electric",
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a",
    features: ["Autopilot", "7 Seats", "All-Wheel Drive", "Glass Roof", "Fast Charging"],
    pricing: { daily: 100, weekly: 630, monthly: 2300 },
    available: true
  },
  {
    model: "Toyota Land Cruiser",
    brand: "Toyota",
    year: 2023,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf",
    features: ["Automatic", "7 Seats", "4x4", "Off-road Mode", "Navigation", "Leather Seats"],
    pricing: { daily: 130, weekly: 820, monthly: 3000 },
    available: false
  },
  {
    model: "Mini Cooper",
    brand: "Mini",
    year: 2022,
    category: "Hatchback",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d",
    features: ["Manual", "4 Seats", "Panoramic Roof", "Sport Mode", "Bluetooth"],
    pricing: { daily: 45, weekly: 270, monthly: 980 },
    available: true
  },
  {
    model: "Lamborghini Urus",
    brand: "Lamborghini",
    year: 2023,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1621135802920-133df287f89c",
    features: ["Automatic", "5 Seats", "AWD", "Carbon Fiber Trim", "Sport Exhaust", "Navigation"],
    pricing: { daily: 400, weekly: 2600, monthly: 9500 },
    available: true
  },
  {
    model: "Ford Explorer",
    brand: "Ford",
    year: 2022,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1551522435-a13afa10f103",
    features: ["Automatic", "7 Seats", "4WD", "Apple CarPlay", "Third Row Seating", "Backup Camera"],
    pricing: { daily: 75, weekly: 460, monthly: 1700 },
    available: true
  },
];

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("carRentalDB");
    const collection = db.collection("cars");

    await collection.deleteMany({});
    const result = await collection.insertMany(cars);

    console.log(`Inserted ${result.insertedCount} cars into the database.`);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    await client.close();
  }
}

run();
