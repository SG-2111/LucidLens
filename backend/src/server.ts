import dotenv from "dotenv";

dotenv.config();

import express from "express";
import cors from "cors";

import analyzeRoutes from "./routes/analyzeRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/analyze", analyzeRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});