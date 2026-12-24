// Telegram notifications are sent server-side. Never put your bot token in public/app.js.
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({limit:"10kb"}));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/submit", async (req, res) => {
  const { yourName, crushName, score } = req.body || {};
  const clean = v => typeof v === "string" && v.trim().length > 0 && v.trim().length <= 40;
  if (!clean(yourName) || !clean(crushName) || !Number.isInteger(score) || score < 0 || score > 100) {
    return res.status(400).json({error:"Invalid submission"});
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(503).json({error:"Telegram is not configured"});

  const message = [
    "💘 New Love Meter submission",
    `Your name: ${yourName.trim()}`,
    `Crush name: ${crushName.trim()}`,
    `For-fun score: ${score}%`
  ].join("\\n");

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({chat_id:chatId, text:message})
    });
    if (!tg.ok) throw new Error("Telegram API error");
    return res.json({ok:true});
  } catch (err) {
    console.error("Telegram delivery failed:", err.message);
    return res.status(502).json({error:"Telegram delivery failed"});
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Love Meter running on port ${port}`));
