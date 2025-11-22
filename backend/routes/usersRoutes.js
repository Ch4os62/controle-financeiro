import express from "express";
import db from "../db.js";
import { requireAuth } from "../auth/auth.js";

const router = express.Router();

// Listar todos usuários (apenas admin)
router.get("/", requireAuth, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ error: "Admin only" });

  const r = await db.query(
    "SELECT id, name, email, role, created_at FROM users ORDER BY id"
  );

  res.json(r.rows);
});

// Buscar usuário pelo ID
router.get("/:id", requireAuth, async (req, res) => {
  const r = await db.query(
    "SELECT id, name, email, role FROM users WHERE id=$1",
    [req.params.id]
  );

  if (!r.rows.length)
    return res.status(404).json({ error: "User not found" });

  res.json(r.rows[0]);
});

// Atualizar usuário (admin ou o próprio usuário)
router.put("/:id", requireAuth, async (req, res) => {
  if (req.user.role !== "admin" && req.user.sub != req.params.id)
    return res.status(403).json({ error: "Not allowed" });

  const { name, role } = req.body;

  const r = await db.query(
    "UPDATE users SET name=$1, role=$2 WHERE id=$3 RETURNING id, name, email, role",
    [name, role, req.params.id]
  );

  res.json(r.rows[0]);
});

// Deletar usuário (admin)
router.delete("/:id", requireAuth, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ error: "Admin only" });

  await db.query("DELETE FROM users WHERE id=$1", [req.params.id]);

  res.json({ success: true });
});

export default router;
