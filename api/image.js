export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const { prompt } = req.body || {};
    const cleanPrompt = String(prompt || "").trim();
    if (!cleanPrompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }
    const seed = Math.floor(Math.random() * 1000000);
    const encoded = encodeURIComponent(cleanPrompt);
    const imgUrl = `https://image.pollinations.ai/prompt/${encoded}?width=768&height=768&seed=${seed}&nologo=true`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    const upstream = await fetch(imgUrl, { signal: controller.signal });
    clearTimeout(timer);

    if (!upstream.ok) {
      return res.status(200).json({ url: imgUrl, image: imgUrl });
    }
    const arrayBuf = await upstream.arrayBuffer();
    const base64 = Buffer.from(arrayBuf).toString("base64");
    const mime = upstream.headers.get("content-type") || "image/jpeg";
    const dataUrl = `data:${mime};base64,${base64}`;
    return res.status(200).json({ image: dataUrl, url: imgUrl });
  } catch (err) {
    return res.status(500).json({ error: "Image generation failed, please retry." });
  }
}
