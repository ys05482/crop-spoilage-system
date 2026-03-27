import Prediction from "../models/predictionModel.js";

// 🧠 Predict + Store
export const predictSpoilage = async (req, res) => {
  try {
    const { crop, temperature, humidity, storageType } = req.body;

    if (!crop || !temperature || !humidity || !storageType) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    let life = 5 - temperature * 0.1 - humidity * 0.05;

    const data = {
      crop,
      temperature,
      humidity,
      storageType,
      shelfLifeDays: Math.max(1, Math.round(life)),
      risk: life < 2 ? "high" : "medium",
    };

    const saved = await Prediction.create(data);

    res.json({
      success: true,
      data: saved,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Prediction failed",
    });
  }
};

// 📊 Get ALL Data (for AI training)
export const getAllData = async (req, res) => {
  try {
    const data = await Prediction.find();

    res.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch data",
    });
  }
};
