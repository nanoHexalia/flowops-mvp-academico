import jwt from "jsonwebtoken";

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ ok: false, message: "Token requerido" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "workflowcx360_secret_dev");
    req.user = decoded;
    next();
  } catch (_error) {
    return res.status(401).json({ ok: false, message: "Token inválido" });
  }
}
