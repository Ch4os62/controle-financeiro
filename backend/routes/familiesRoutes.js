import express from "express";
import db from "../db.js";
import { requireAuth } from "../auth/auth.js";

const router = express.Router();

// Criar família
router.post("/", requireAuth, async (req, res) => {
  const { name } = req.body;

  const r = await db.query(
    "INSERT INTO families (name) VALUES ($1) RETURNING id, name",
    [name]
  );

  res.json(r.rows[0]);
});

// Listar famílias do usuário
router.get("/", requireAuth, async (req, res) => {
  const r = await db.query(
    `SELECT f.id, f.name
     FROM families f
     JOIN family_members fm ON fm.family_id = f.id
     WHERE fm.user_id = $1`,
    [req.user.sub]
  );

  res.json(r.rows);
});

export default router;
