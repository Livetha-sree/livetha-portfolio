import { setSessionCookie, signSessionToken, verifyAdminPassword } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: "ADMIN_PASSWORD is not configured on the server." });
  }

  const { password } = req.body || {};
  if (!verifyAdminPassword(password)) {
    return res.status(401).json({ error: "Invalid administrator password." });
  }

  const token = signSessionToken();
  setSessionCookie(res, token);
  return res.status(200).json({ authenticated: true });
}
