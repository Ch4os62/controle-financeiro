import express from "express";
import bcrypt from "bcrypt";
import db from "../db.js";
import { signAccessToken, signRefreshToken } from "../auth/jwt.js";

const router = express.Router();
const saltRounds = 12;

// Criar usuário
router.post("/signup", async (req, res) => {
  const { email, password, name, role } = req.body;

  if (!email || !password)
    return res.status(400).json({ error: "email and password required" });

  try {
    const hash = await bcrypt.hash(password, saltRounds);

    const r = await db.query(
      "INSERT INTO users (email, password_hash, name, role) VALUES ($1,$2,$3,$4) RETURNING id, email, name, role",
      [email, hash, name || null, role || "integrante"]
    );

    res.status(201).json(r.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "user creation failed" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const r = await db.query(
    "SELECT id, email, password_hash, name, role FROM users WHERE email=$1",
    [email]
  );

  const user = r.rows[0];
  if (!user) return res.status(401).json({ error: "invalid credentials" });

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: "invalid credentials" });

  const families = await db.query(
    "SELECT family_id FROM family_members WHERE user_id=$1",
    [user.id]
  );

  const payload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    families: families.rows.map((f) => f.family_id)
  };

  const access = signAccessToken(payload);
  const refresh = signRefreshToken({ sub: user.id });

  res.json({ accessToken: access, refreshToken: refresh, user: payload });
});

export default router;
