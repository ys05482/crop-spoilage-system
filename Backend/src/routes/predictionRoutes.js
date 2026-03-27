import express from "express";
import {
  predictSpoilage,
  getAllData,
} from "../controllers/predictionController.js";

const router = express.Router();

router.post("/predict", predictSpoilage);
router.get("/data", getAllData);

export default router;
