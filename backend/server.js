require("dotenv").config();
const express = require("express");
const cors = require("cors");
const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require("./routes/orderRoutes");

const connectDB = require("./config/db");

const app = express();


//Middlewares
const cors = require("cors");

const allowedOrigins = [
  "http://localhost:5173",
  "https://nexora-nine-sand-14.vercel.app",
  "https://nexora-choudhary6.vercel.app",
];

app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      allowedOrigins.includes(origin) ||
      /^https:\/\/nexora-[a-z0-9]+-choudhary6\.vercel\.app$/.test(origin)
    ) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));

app.use(express.json());

connectDB();


app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);


//Test api
app.get("/", (req, res) => {
    res.send("NEXORA API is running successfully");
});


//Server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`NEXORA Server running on port ${PORT}`);  
});