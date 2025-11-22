import express from "express";
import db from "../db.js";
import { requireAuth, requireFamilyAccess } from "../auth/auth.js";

const router = express.Router();

// Listar membros da família
router.get("/:familyId/members", requireAuth, requireFamilyAccess, async (req, res) => {
  const r = await db.query(
    `SELECT u.id, u.name, u.email, u.role
     FROM users u
     JOIN family_members fm ON fm.user_id = u.id
     WHERE fm.family_id=$1`,
    [req.params.familyId]
  );

  res.json(r.rows);
});

// Adicionar membro
router.post("/add-member", requireAuth, async (req, res) => {
  const { family_id, user_id, role } = req.body;

  const r = await db.query(
    `INSERT INTO family_members (family_id, user_id, role)
     VALUES ($1,$2,$3)
     RETURNING *`,
    [family_id, user_id, role]
  );

  res.json(r.rows[0]);
});

export default router;
