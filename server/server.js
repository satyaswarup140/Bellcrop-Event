const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

/* ---------- Load ENV FIRST ---------- */
require("dotenv").config({ path: "./.env" });

/* ---------- Debug ENV ---------- */
console.log("ENV MONGO_URI =", process.env.MONGO_URI);
console.log("ENV PORT =", process.env.PORT);

/* ---------- App Init ---------- */
const app = express();

app.use(cors());
app.use(express.json());

/* ---------- Root Health Route ---------- */
app.get("/", (req, res) => {
  res.send("Event Platform API is running 🚀");
});

/* ---------- Mongo Connect ---------- */
if (!process.env.MONGO_URI) {
  console.error("❌ MONGO_URI is undefined. Check your .env file");
  process.exit(1);
}

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => {
    console.error("Mongo connection error:", err.message);
    process.exit(1);
  });

/* ---------- Routes ---------- */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/register", require("./routes/registrationRoutes"));

/* ---------- Server Start ---------- */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
