const mongoose = require("mongoose");
const Document = require("./models/Document");
require("dotenv").config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/document_search";

const sampleDocuments = [
  {
    document_name: "Indian Cinema Guide",
    category: "Movies",
    description: "Information about Indian movies, film industries and popular genres",
    content: "Indian cinema includes Telugu, Tamil, Hindi, Malayalam and Kannada film industries. Popular movie genres include action, comedy, drama, romance, thriller and science fiction. Movies are released in theatres and through streaming platforms. Directors, actors, producers and music composers contribute to filmmaking."
  },
  {
    document_name: "Reading and Books Collection",
    category: "Books",
    description: "Information about different types of books and reading habits",
    content: "Books are available in different categories such as fiction, non-fiction, biographies, history, science, technology and self-development. Reading improves vocabulary, knowledge, imagination and communication skills. Libraries and online platforms provide access to books in printed and digital formats."
  },
  {
    document_name: "Indian Food and Cuisine",
    category: "Food",
    description: "Information about Indian dishes, ingredients and food varieties",
    content: "Indian cuisine offers a variety of vegetarian and non-vegetarian dishes. Popular foods include biryani, dosa, idli, pulao, chapati and curries. Rice, wheat, vegetables, spices and lentils are common ingredients. Food habits and cooking styles vary across different regions of India."
  },
  {
    document_name: "Smartphone Buying Guide",
    category: "Mobiles",
    description: "Information about smartphone features and specifications",
    content: "Smartphones are available with different features such as AMOLED displays, powerful processors, multiple cameras, fast charging and large batteries. Important factors to consider before buying a mobile phone include price, RAM, storage, camera quality, battery capacity, software updates and performance."
  },
  {
    document_name: "Fashion and Clothing Guide",
    category: "Clothes",
    description: "Information about clothing styles, fabrics and fashion trends",
    content: "Clothing includes traditional wear, casual wear, formal wear and sportswear. Cotton, silk, linen, wool and polyester are commonly used fabrics. Sarees, kurtas, shirts, trousers, jeans and dresses are popular clothing options. Fashion choices depend on personal preferences, seasons and occasions."
  },
  {
    document_name: "Motorcycle Information Guide",
    category: "Bikes",
    description: "Information about motorcycles, mileage and maintenance",
    content: "Motorcycles are available in commuter, sports, cruiser and adventure categories. Important specifications include engine capacity, mileage, braking system, suspension, fuel tank capacity and seating comfort. Regular servicing, engine oil changes, tyre pressure checks and brake inspections help maintain motorcycle performance."
  },
  {
    document_name: "Hyderabad City Guide",
    category: "Hyderabad",
    description: "Information about Hyderabad tourism, transport and famous places",
    content: "Hyderabad is the capital of Telangana and is known for its history, technology industry and food culture. Popular attractions include Charminar, Golconda Fort, Hussain Sagar, Salar Jung Museum and Ramoji Film City. The city has metro rail, buses, railway stations and an international airport."
  },
  {
    document_name: "Healthcare and Medical Services Guide",
    category: "Medicals",
    description: "General information about healthcare facilities and medical services",
    content: "Healthcare services include general consultation, diagnostic testing, emergency care, vaccination and preventive health checkups. Hospitals, clinics, pharmacies and diagnostic centres provide different medical services. Patients should consult qualified healthcare professionals for diagnosis, treatment and medication advice."
  }
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected");
    await Document.deleteMany({});
    console.log("Existing documents cleared");
    await Document.insertMany(sampleDocuments);
    console.log(sampleDocuments.length + " sample documents inserted successfully");
    await mongoose.disconnect();
    console.log("Done. MongoDB disconnected.");
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seed();
