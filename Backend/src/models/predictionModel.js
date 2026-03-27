import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema(
  {
    crop: {
      type: String,
      required: true,
      enum: ["tomato", "potato", "wheat", "rice"],
      lowercase: true,
      trim: true,
    },
    temperature: {
      type: Number,
      required: true,
      min: -10,
      max: 60,
    },
    humidity: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    storageType: {
      type: String,
      required: true,
      enum: ["cold", "open", "warehouse"],
      lowercase: true,
    },
    shelfLifeDays: {
      type: Number,
      required: true,
      min: 0,
    },
    risk: {
      type: String,
      enum: ["low", "medium", "high"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// 🔍 Index for faster queries (history sorting)
predictionSchema.index({ createdAt: -1 });

const Prediction = mongoose.model("Prediction", predictionSchema);

export default Prediction;
