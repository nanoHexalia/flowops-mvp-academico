import jwt from "jsonwebtoken";
import { users } from "../utils/seedData.js";

export function login(req, res) {
  const { email, password } = req.body;
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user) {
    return res.status(401).json({ ok: false, message: "Credenciales inválidas" });
  }

  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    process.env.JWT_SECRET || "workflowcx360_secret_dev",
    { expiresIn: "8h" }
  );

  return res.json({
    ok: true,
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
}
