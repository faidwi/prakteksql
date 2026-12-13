import { setCredentialsCookie, getCredentials } from "../../lib/settings";

export default function handler(req, res) {
  if (req.method === "GET") {
    res.status(200).json(getCredentials(req));
    return;
  }

  if (req.method === "POST") {
    const { username, npm, company } = req.body || {};
    if (!username || !npm) {
      res.status(400).json({ error: "Nama dan ID Karyawan wajib diisi" });
      return;
    }
    setCredentialsCookie(res, username, npm, company || "PT Karya Bundo");
    res.status(200).json({ ok: true });
    return;
  }

  res.status(405).json({ error: "Method not allowed" });
}
