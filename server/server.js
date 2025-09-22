const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const todoRoutes = require("./routes/todoRoutes");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/todosdb";

app.use(cors());
app.use(express.json());
app.use("/api/todos", todoRoutes);

app.get("/", (req, res) => res.send("Todo backend server is running!"));

mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error("MongoDB connection error:", err));
