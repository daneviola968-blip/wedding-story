// pages/api/claude.js
// 这是服务端代理路由，API Key 只在服务器上使用，不会暴露给浏览器

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API Key 未配置，请在环境变量中设置 ANTHROPIC_API_KEY" });
  }

  try {
    const { system, user } = req.body;

    if (!system || !user) {
      return res.status(400).json({ error: "缺少 system 或 user 参数" });
    }

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system,
        messages: [{ role: "user", content: user }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({ error: data.error?.message || "Anthropic API 错误" });
    }

    const text = data.content?.map((b) => b.text || "").join("") || "";
    return res.status(200).json({ text });

  } catch (err) {
    console.error("Claude API error:", err);
    return res.status(500).json({ error: "服务器内部错误，请稍后重试" });
  }
}
