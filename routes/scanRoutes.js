const express = require("express");
const router = express.Router();
const multer = require("multer");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 }, // حد أقصى 8MB
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

router.post("/image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "لم يتم إرسال صورة" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash-lite" });

    const prompt = `
استخرج بيانات تسجيل جهاز الصيانة من الصورة (سواء كانت مكتوبة بخط اليد أو مطبوعة أو مصورة من شاشة، وبأي زاوية دوران).
أعد النتيجة بصيغة JSON فقط بدون أي نص إضافي أو علامات markdown، بالمفاتيح التالية:
{
  "customerName": "",
  "phone": "",
  "deviceType": "",
  "problem": "",
  "rawSummary": ""
}
إذا كان حقل غير موجود اتركه سلسلة نصية فارغة "".
`;

    const imagePart = {
      inlineData: {
        data: req.file.buffer.toString("base64"),
        mimeType: req.file.mimetype || "image/jpeg",
      },
    };

    const result = await model.generateContent([prompt, imagePart]);
    const responseText = result.response.text().trim();

    // تنظيف أي ```json لو وُجد
    const cleanedJson = responseText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();

    const parsed = JSON.parse(cleanedJson);
    res.json(parsed);
  } catch (error) {
    console.error("Gemini Scan Error:", error);
    res.status(500).json({ message: "تعذر تحليل الصورة بالذكاء الاصطناعي" });
  }
});

module.exports = router;
