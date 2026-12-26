import dotenv from "dotenv";
import mongoose from "mongoose";
import RestaurantModel from "./models/RestaurantModel.js";

dotenv.config();

const localityCoordinates = {
  "Wakad": [73.7667, 18.5987],
  "Baner": [73.7868, 18.5590],
  "Hinjewadi": [73.7375, 18.5913],
  "Kothrud": [73.8050, 18.5074],
  "Koregaon Park": [73.8926, 18.5362],
  "Viman Nagar": [73.9143, 18.5679],
  "FC Road": [73.8407, 18.5246],
  "Shivaji Nagar": [73.8507, 18.5314],
  "Aundh": [73.8066, 18.5602],
  "Magarpatta": [73.9284, 18.5158],
  "Pimple Saudagar": [73.7925, 18.5987]
};

const restaurantAssignments = [
  { name: "Kwality Refreshments", locality: "Wakad", location: "Datta Mandir Road, Wakad, Pune", coords: [73.7680, 18.6010] },
  { name: "Truffle Pizza Presto", locality: "Baner", location: "High Street, Baner, Pune", coords: [73.7885, 18.5620] },
  { name: "Pasta Palace & Pizza", locality: "Wakad", location: "Kaspate Vasti, Wakad, Pune", coords: [73.7650, 18.5970] },
  { name: "Biryani House", locality: "Hinjewadi", location: "Phase 1, Hinjewadi IT Park, Pune", coords: [73.7390, 18.5925] },
  { name: "Royal Mughlai & Biryani Hub", locality: "Kothrud", location: "Near MIT College, Paud Road, Kothrud, Pune", coords: [73.8070, 18.5085] },
  { name: "The Big Melt Burger Co.", locality: "Baner", location: "Balewadi High Street, Baner, Pune", coords: [73.7840, 18.5680] },
  { name: "Burger Bistro", locality: "Aundh", location: "ITF Grounds, Aundh, Pune", coords: [73.8090, 18.5615] },
  { name: "Mumbai Toast & Subs", locality: "Wakad", location: "Bhumkar Chowk, Wakad, Pune", coords: [73.7620, 18.6030] },
  { name: "Dessert Junction", locality: "Koregaon Park", location: "Lane 7, Koregaon Park, Pune", coords: [73.8940, 18.5380] },
  { name: "Baskin Robbins", locality: "Viman Nagar", location: "Phoenix Marketcity, Viman Nagar, Pune", coords: [73.9160, 18.5695] },
  { name: "Anna's South Indian", locality: "Shivaji Nagar", location: "Near FC College, FC Road, Pune", coords: [73.8420, 18.5260] },
  { name: "Gourmet Rolls & Wraps", locality: "Hinjewadi", location: "Phase 2, Hinjewadi, Pune", coords: [73.7290, 18.5870] },
  { name: "Khichdi Express", locality: "Wakad", location: "Hinjewadi-Wakad Link Road, Pune", coords: [73.7640, 18.5995] },
  { name: "Cravely Flagship Hub", locality: "Wakad", location: "Main Hub, Wakad, Pune", coords: [73.7670, 18.6000] },
  { name: "Cravely (creave.ly) Flagship Hub", locality: "Wakad", location: "Main Hub, Wakad, Pune", coords: [73.7670, 18.6000] }
];

async function updateLocations() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("Connected to DB to update restaurant coordinates...");

  const allRestaurants = await RestaurantModel.find({});
  console.log(`Found ${allRestaurants.length} restaurants.`);

  for (const rest of allRestaurants) {
    const match = restaurantAssignments.find(r => r.name.toLowerCase() === rest.name.toLowerCase());
    let locality = match?.locality || "Wakad";
    let locationStr = match?.location || rest.location || `${locality}, Pune`;
    let coords = match?.coords || localityCoordinates[locality] || [73.7667, 18.5987];

    rest.locality = locality;
    rest.location = locationStr;
    rest.city = "Pune";
    rest.locationCoords = {
      type: "Point",
      coordinates: coords
    };
    rest.deliveryRadiusKm = 15;
    rest.baseDeliveryFee = 35;
    await rest.save();

    console.log(`✓ Updated "${rest.name}": Locality=${locality}, Coords=[${coords.join(", ")}]`);
  }

  // Ensure 2dsphere index is created
  try {
    await RestaurantModel.collection.createIndex({ locationCoords: "2dsphere" });
    console.log("✓ 2dsphere geospatial index created on locationCoords");
  } catch (err) {
    console.warn("Index creation note:", err.message);
  }

  console.log("All restaurant locations updated successfully!");
  process.exit(0);
}

updateLocations().catch(err => {
  console.error("Error updating locations:", err);
  process.exit(1);
});
