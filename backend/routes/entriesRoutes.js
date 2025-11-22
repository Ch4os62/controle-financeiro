import express from "express";
import db from "../db.js";
import { requireAuth, requireFamilyAccess } from "../auth/auth.js";

const router = express.Router();

// Listar entradas de uma família
router.get("/:familyId", requireAuth, requireFamilyAccess, async (req, res) => {
  const r = await db.query(
    `SELECT id, family_id, category, amount, type, description, created_at
     FROM financial_entries
     WHERE family_id=$1`,
    [req.params.familyId]
  );

  res.json(r.rows);
});

// Criar entrada financeira
router.post("/", requireAuth, requireFamilyAccess, async (req, res) => {
  const { family_id, category, amount, type, description } = req.body;

  const r = await db.query(
    `INSERT INTO financial_entries (family_id, category, amount, type, description)
     VALUES ($1,$2,$3,$4,$5)
     RETURNING *`,
    [family_id, category, amount, type, description]
  );

  res.json(r.rows[0]);
});

export default router;
