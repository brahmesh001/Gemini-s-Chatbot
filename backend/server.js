import express from "express";
import cors from "cors";
import multer from "multer";
// import pdfParse from "pdf-parse";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

dotenv.config();

/* 1️⃣ Create app FIRST */
const app = express();
app.use(cors());
app.use(express.json());

/* 2️⃣ File upload setup */
const upload = multer({ storage: multer.memoryStorage() });

/* 3️⃣ Gemini setup */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-pro" });
const model = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash",
});


/* 4️⃣ In-memory chat state */
let chatState = {
  messages: [],
  documentText: "",
  image: null,
};

/* 5️⃣ Chat endpoint */
// app.post("/chat", async (req, res) => {
//   try {
//     const { message } = req.body;

//     console.log("API KEY:", process.env.GEMINI_API_KEY);

//     chatState.messages.push({ role: "user", text: message });

//     let prompt = "";

//     if (chatState.documentText) {
//       prompt += `Document Context:\n${chatState.documentText}\n\n`;
//     }

//     chatState.messages.forEach(m => {
//       prompt += `${m.role === "user" ? "User" : "Bot"}: ${m.text}\n`;
//     });

//     let result;

//     if (chatState.image) {
//       result = await model.generateContent([
//         prompt,
//         {
//           inlineData: {
//             mimeType: chatState.image.mimetype,
//             data: chatState.image.buffer.toString("base64"),
//           },
//         },
//       ]);
//     } else {
//       result = await model.generateContent(prompt);
//     }

//     const responseText = result.response.text();

//     chatState.messages.push({ role: "bot", text: responseText });

//     res.json({ reply: responseText });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Gemini API error" });
//   }
// });

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    console.log("User message:", message);

    const contents = [
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const result = await model.generateContent({
      contents,
    });

    const responseText =
      result.response.candidates[0].content.parts[0].text;

    res.json({ reply: responseText });
  } catch (error) {
    console.error("Gemini ERROR FULL:", error);
    res.status(500).json({ error: "Gemini API error" });
  }
});


/* 6️⃣ Document upload */
app.post("/upload/document", upload.single("file"), async (req, res) => {
  const file = req.file;
  if (!file) return res.status(400).send("No file uploaded");

  if (file.mimetype === "application/pdf") {
    const data = await pdfParse(file.buffer);
    chatState.documentText = data.text;
  } else if (file.mimetype === "text/plain") {
    chatState.documentText = file.buffer.toString("utf-8");
  } else {
    return res.status(400).send("Unsupported file type");
  }

  res.json({ message: "Document uploaded" });
});

/* 7️⃣ Image upload */
app.post("/upload/image", upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).send("No image uploaded");

  chatState.image = req.file;
  res.json({ message: "Image uploaded" });
});

/* 8️⃣ Reset chat */
app.post("/reset", (req, res) => {
  chatState = { messages: [], documentText: "", image: null };
  res.json({ message: "Chat reset" });
});

/* 9️⃣ Start server */
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
