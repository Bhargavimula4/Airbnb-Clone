const mongoose = require("mongoose");
require("dotenv").config();

const Property = require("./models/Property");

const properties = [
  {
    title: "Luxury Villa with Pool",
    location: "Goa, India",
    price: 4500,
    rating: 4.92,
    category: "Amazing pools",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800"
  },
  {
    title: "Beautiful Mountain Cabin",
    location: "Manali, India",
    price: 3200,
    rating: 4.85,
    category: "Cabins",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800"
  },
  {
    title: "Modern Beach House",
    location: "Bali, Indonesia",
    price: 5500,
    rating: 4.96,
    category: "Beachfront",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800"
  },
  {
    title: "Peaceful Forest Cottage",
    location: "Ooty, India",
    price: 2800,
    rating: 4.78,
    category: "Cabins",
    image: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800"
  },
  {
    title: "Luxury Apartment",
    location: "Hyderabad, India",
    price: 3500,
    rating: 4.89,
    category: "Amazing views",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800"
  },
  {
    title: "Private Pool Villa",
    location: "Kerala, India",
    price: 6000,
    rating: 4.95,
    category: "Amazing pools",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800"
  },
  {
    title: "Cozy Beach Stay",
    location: "Gokarna, India",
    price: 2500,
    rating: 4.82,
    category: "Beachfront",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"
  },
  {
    title: "Mountain View Retreat",
    location: "Shimla, India",
    price: 4000,
    rating: 4.91,
    category: "Amazing views",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800"
  }
];

async function seedProperties() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Property.deleteMany({});
    await Property.insertMany(properties);

    console.log("8 properties added successfully!");

    await mongoose.connection.close();
  } catch (error) {
    console.log("Error:", error.message);
    await mongoose.connection.close();
  }
}

seedProperties();