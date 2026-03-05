const express = require("express");
//const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 4000;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());

// Conectar a MongoDB
/*mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error conectando a MongoDB:", err));*/

// Rutas Endpoints
const sitiosRoutes = require("./router/sitios.router");
app.use("/api/sitios", sitiosRoutes);

// Ruta base
app.get("/", (req, res) => {
  res.send("Welcome to ReTu Backend!");
});

app.listen(port, () => {
  console.log(`Server running in http://localhost:${port}`);
});
