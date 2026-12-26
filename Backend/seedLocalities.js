import dotenv from "dotenv";
import mongoose from "mongoose";
import RestaurantModel from "./models/RestaurantModel.js";

dotenv.config();

const RESTAURANT_LOCALITY_MAP = {
  "Cravely (creave.ly) Flagship Hub": { locality: "Wakad", coordinates: [73.7667, 18.5987], location: "Dutta Mandir Road, Wakad, Pune" },
  "Kwality Refreshments": { locality: "FC Road", coordinates: [73.8415, 18.5246], location: "Fergusson College Rd, Shivaji Nagar, Pune" },
  "Mr & Mrs Idly": { locality: "Baner", coordinates: [73.7912, 18.5590], location: "High Street, Baner, Pune" },
  "Gayatri Bhel": { locality: "Kothrud", coordinates: [73.8158, 18.5074], location: "Karve Road, Kothrud, Pune" },
  "Upsouth": { locality: "Wakad", coordinates: [73.7667, 18.5987], location: "Near Bhumkar Chowk, Wakad, Pune" },
  "Wok & Roll Chinese": { locality: "Hinjewadi", coordinates: [73.7380, 18.5913], location: "Phase 1, Hinjewadi IT Park, Pune" },
  "Golden Dragon": { locality: "Koregaon Park", coordinates: [73.8938, 18.5362], location: "North Main Road, Koregaon Park, Pune" },
  "The Chow Mein Place": { locality: "Viman Nagar", coordinates: [73.9143, 18.5679], location: "Phoenix Marketcity Area, Viman Nagar, Pune" },
  "Truffle Pizza Presto": { locality: "Baner", coordinates: [73.7912, 18.5590], location: "Balewadi High Street, Baner, Pune" },
  "Pasta Palace & Pizza": { locality: "Kalyani Nagar", coordinates: [73.9022, 18.5492], location: "Central Avenue, Kalyani Nagar, Pune" },
  "Biryani House": { locality: "Camp", coordinates: [73.8797, 18.5158], location: "MG Road, Pune Camp, Pune" },
  "Behrouz Biryani": { locality: "Wakad", coordinates: [73.7667, 18.5987], location: "Kaspate Vasti, Wakad, Pune" },
  "Burger Bistro": { locality: "Aundh", coordinates: [73.8055, 18.5580], location: "ITIC Road, Aundh, Pune" },
  "Sandwich Express": { locality: "FC Road", coordinates: [73.8415, 18.5246], location: "Deccan Gymkhana, FC Road, Pune" },
  "Dessert Junction": { locality: "Koregaon Park", coordinates: [73.8938, 18.5362], location: "Lane 7, Koregaon Park, Pune" },
  "Baskin Robbins": { locality: "Wakad", coordinates: [73.7667, 18.5987], location: "Datta Mandir Chowk, Wakad, Pune" },
  "Anna's South Indian": { locality: "Shivaji Nagar", coordinates: [73.8507, 18.5314], location: "JM Road, Shivaji Nagar, Pune" },
  "Gourmet Rolls & Wraps": { locality: "Hinjewadi", coordinates: [73.7380, 18.5913], location: "Phase 2, Hinjewadi, Pune" },
  "Khichdi Express": { locality: "Kothrud", coordinates: [73.8158, 18.5074], location: "Paud Road, Kothrud, Pune" }
};


async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    const restaurants = await RestaurantModel.find({});
    let updated = 0;

    for (const rest of restaurants) {
      const mapping = RESTAURANT_LOCALITY_MAP[rest.name];
      if (mapping) {
        rest.locality = mapping.locality;
        rest.location = mapping.location;
        rest.city = "Pune";
        rest.locationCoords = {
          type: "Point",
          coordinates: mapping.coordinates
        };
        await rest.save();
        updated++;
        console.log(`Updated "${rest.name}" -> ${mapping.locality} [${mapping.coordinates.join(", ")}]`);
      } else {
        rest.locality = "Wakad";
        rest.city = "Pune";
        rest.locationCoords = {
          type: "Point",
          coordinates: [73.7667, 18.5987]
        };
        await rest.save();
        updated++;
      }
    }

    console.log(`Successfully updated ${updated} restaurants with geo coordinates and Pune localities.`);
    process.exit(0);
  } catch (err) {
    console.error("Error seeding localities:", err);
    process.exit(1);
  }
}

seed();