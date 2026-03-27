import express from "express";
import cors from "cors";
import predictionRoutes from "./routes/predictionRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", predictionRoutes);

app.get("/", (req, res) => {
  res.send("Backend is working");
});

export default app;
