import { parseCookies, verifySessionToken } from "../_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const cookies = parseCookies(req);
  const authenticated = verifySessionToken(cookies.livetha_admin_session);
  return res.status(200).json({
    authenticated,
    configured: Boolean(process.env.ADMIN_PASSWORD),
  });
}
