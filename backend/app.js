const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const doctorRoutes = require("./routes/doctor.routes");
const specializationRoutes = require("./routes/specialization.routes");
const surgeryRoutes = require("./routes/surgery.routes");
const errorHandler = require("./middleware/error.middleware");

dotenv.config({ path: path.join(__dirname, "config", "config.env") });

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CureWell Hospital Management API is running"
  });
});

app.use("/api/doctors", doctorRoutes);
app.use("/api/specializations", specializationRoutes);
app.use("/api/surgeries", surgeryRoutes);

app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use(errorHandler);

module.exports = app;
