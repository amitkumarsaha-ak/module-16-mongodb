const express = require("express");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();

const PORT = 3000;

const client = new MongoClient(process.env.MONGODB_URI);

async function connectDB() {
  try {
    await client.connect();

    console.log("MongoDB connected successfully");

    const db = client.db("module16");
    const students = db.collection("students");

    console.log("Students collection is ready");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Module 16 MongoDB Project Running");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});