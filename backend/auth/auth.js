import { verifyToken } from "./jwt.js";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "no token" });

  const [type, token] = header.split(" ");
  if (type !== "Bearer" || !token)
    return res.status(401).json({ error: "malformed token" });

  try {
    const payload = verifyToken(token);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "invalid token" });
  }
}

export function requireFamilyAccess(req, res, next) {
  const user = req.user;
  const familyId =
    req.params.familyId || req.body.familyId || req.body.family_id;

  if (!familyId)
    return res.status(400).json({ error: "family id required" });

  if (user.role === "admin") {
    return res.status(403).json({ error: "Admins cannot view family data" });
  }

  if (!user.families.includes(Number(familyId))) {
    return res.status(403).json({ error: "Unauthorized family access" });
  }

  next();
}
