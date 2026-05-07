import { Router } from "express";

const router = Router();

const EXTERNAL_BASE = (process.env.ADMIN_API_BASE_URL ?? "").replace(/\/$/, "");

async function proxyRequest(
  method: string,
  externalUrl: string,
  body: unknown,
  authHeader?: string,
): Promise<{ status: number; data: unknown }> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (authHeader) {
    headers["Authorization"] = authHeader;
  }

  const res = await fetch(externalUrl, {
    method,
    headers,
    body: method !== "GET" ? JSON.stringify(body) : undefined,
  });

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  return { status: res.status, data };
}

router.post("/admin/login", async (req, res) => {
  if (!EXTERNAL_BASE) {
    res.status(503).json({ message: "Admin API is not configured." });
    return;
  }

  try {
    const { status, data } = await proxyRequest(
      "POST",
      `${EXTERNAL_BASE}/api/admin/login`,
      req.body,
    );
    res.status(status).json(data);
  } catch (err) {
    req.log.error({ err }, "Admin proxy: login request failed");
    res.status(502).json({ message: "Could not reach the authentication server." });
  }
});

export default router;
