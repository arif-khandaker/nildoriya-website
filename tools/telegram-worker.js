// Cloudflare Worker: নীল দরিয়ার নতুন অর্ডারের খবর Telegram-এ পাঠায়।
// গোপন মান (Cloudflare → Worker → Settings → Variables and Secrets, ধরন Secret):
//   TG_TOKEN = BotFather-এর দেওয়া চাবি,  TG_CHAT = তোমার চ্যাট আইডি
// এই ফাইলে কোনো চাবি নেই।
const ALLOW = ["https://nildoriya.com", "https://www.nildoriya.com"];
const cors = (o) => ({ "Access-Control-Allow-Origin": o, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type", "Vary": "Origin" });
export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    if (!ALLOW.includes(origin)) return new Response("no", { status: 403 });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (req.method !== "POST") return new Response("no", { status: 405, headers: cors(origin) });
    let d; try { d = await req.json(); } catch (e) { return new Response("bad", { status: 400, headers: cors(origin) }); }
    const id = String(d.id || "").slice(0, 24);
    if (!/^ND-[0-9A-Z-]{4,20}$/.test(id)) return new Response("bad", { status: 400, headers: cors(origin) });
    const items = Array.isArray(d.items) ? d.items.slice(0, 12).map(i => String(i.t || "").slice(0, 60) + " × " + (Number(i.q) || 1)).join("\n") : "";
    const total = Number(d.total) || 0;
    const text = "🔔 নতুন অর্ডার ৳" + total + "\n" + id + "\n" + items + "\n\nবিস্তারিত: https://nildoriya.com/admin/";
    const r = await fetch("https://api.telegram.org/bot" + env.TG_TOKEN + "/sendMessage", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.TG_CHAT, text, disable_web_page_preview: true }) });
    return new Response(r.ok ? "ok" : "fail", { status: r.ok ? 200 : 502, headers: cors(origin) });
  }
};
