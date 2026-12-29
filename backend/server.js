const express = require("express");
const cors = require("cors");
require("dotenv").config();

const itemRoutes = require("./routes/item.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
require("./models/Item");

const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL || true }));
app.use(express.json());

app.use("/api/items", itemRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Campus Lost and Found API" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
