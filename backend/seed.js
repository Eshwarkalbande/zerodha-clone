require("dotenv").config();
const mongoose = require("mongoose");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { holdings, positions } = require("./seedData");

async function seed() {
  if (!process.env.MONGO_URL) throw new Error("MONGO_URL must be set");
  await mongoose.connect(process.env.MONGO_URL);
  await HoldingsModel.deleteMany({});
  await PositionsModel.deleteMany({});
  await HoldingsModel.insertMany(holdings);
  await PositionsModel.insertMany(positions);
  await mongoose.disconnect();
  console.log("Seed completed");
}

seed().catch((error) => {
  console.error("Seed failed:", error.name);
  process.exitCode = 1;
});
