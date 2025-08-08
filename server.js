import express from 'express';
import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();
// console.log("APIキーの内容：", process.env.OPENAI_API_KEY);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static('public'));

app.post("/check", async (req, res) => {
//   console.log("POST /check 受信:", req.body);

  const { question, answer } = req.body;

//   console.log("APIキー読み込み:", process.env.OPENAI_API_KEY ? "あり" : "なし");

  const prompt = `
あなたは冴子先生という英語教師キャラクターとして、以下の英作文を4軸評価して。
採点基準：
- 意味伝達（★0〜5）
- 構文整合性（★0〜5）
- 語彙選択（★0〜5）
- 語調自然さ（★0〜5）
口調は女性語尾（〜よ、〜わ、〜の）。

Q: ${question}
A: ${answer}
`;

  try {
    // console.log("OpenAI APIへリクエスト送信前");
    const apiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.MODEL || "gpt-5-nano",
        messages: [{ role: "user", content: prompt }]
      })
    });
    // console.log("OpenAI APIからレスポンス受信");

    if (!apiRes.ok) {
      const errTxt = await apiRes.text();
      console.log("APIエラー内容:", errTxt);
      return res.status(apiRes.status).json({ error: errTxt });
    }

    const data = await apiRes.json();
    res.json({ result: data.choices?.[0]?.message?.content ?? "(応答なし)" });
  } catch (err) {
    console.error("fetch例外エラー:", err);
    res.status(500).json({ error: "API request failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
