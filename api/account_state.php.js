export default function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "https://bloxchase.com");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    res.setHeader("Cache-Control", "no-store, private, max-age=0");
    res.setHeader("X-Content-Type-Options", "nosniff");
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const nowMs = Date.now();
  const nowSeconds = Math.floor(nowMs / 1000);
  const expiresIn5MinUtc = new Date(nowMs + 5 * 60 * 1000).toUTCString();

  const toInt = (val, fallback) => {
    const parsed = Number.parseInt(val, 10);
    return Number.isFinite(parsed) ? parsed : fallback;
  };

  const toBool = (val, fallback) => {
    if (val === "true") return true;
    if (val === "false") return false;
    return fallback;
  };

  const balance = toInt(req.query.balance, 45000);
  const availableBalance = toInt(req.query.available_balance, balance);
  const pendingBalance = toInt(req.query.pending_balance, 0);
  const pendingNextUnlockTs = toInt(req.query.pending_next_unlock_ts, 0);
  const xp = toInt(req.query.xp, 5000);
  const level = toInt(req.query.level, 0);
  const levelXp = toInt(req.query.level_xp, 5000);
  const levelCost = toInt(req.query.level_cost, 100);
  const unread = toInt(req.query.unread, 1);
  const settledRewards = toInt(req.query.settled_rewards, 0);
  const restricted = toBool(req.query.restricted, false);
  const online = toInt(req.query.online, 23);
  const presenceWindowSeconds = toInt(req.query.presence_window_seconds, 120);

  const payload = {
    balance,
    available_balance: availableBalance,
    pending_balance: pendingBalance,
    pending_next_unlock_ts: pendingNextUnlockTs,
    pending_schedule: [],
    xp,
    level,
    level_xp: levelXp,
    level_cost: levelCost,
    unread,
    reward_notice: null,
    settled_rewards: settledRewards,
    restricted,
    online,
    presence_window_seconds: presenceWindowSeconds,
    server_time: nowSeconds
  };

  res.setHeader("Cache-Control", "no-store, private, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", expiresIn5MinUtc);
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  return res.status(200).json(payload);
}
