require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDb = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDb();

app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Routes
app.use("/users", userRoutes);


app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});