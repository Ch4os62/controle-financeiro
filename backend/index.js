import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./routes/authRoutes.js";
import usersRoutes from "./routes/usersRoutes.js";
import familiesRoutes from "./routes/familiesRoutes.js";
import entriesRoutes from "./routes/entriesRoutes.js";
import householdRoutes from "./routes/householdRoutes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: "*" }));
app.use(express.json());

// Rotas
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/families", familiesRoutes);
app.use("/api/entries", entriesRoutes);
app.use("/api/household", householdRoutes);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Backend rodando na porta ${PORT}`);
});
