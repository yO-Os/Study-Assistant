const OpenAI = require("openai");
const pdf = require("pdf-parse"); // Install this: npm install pdf-parse

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

async function generateStudyMaterial(pdfBase64) {
  try {
    // 1. Convert Base64 to Buffer and extract text
    const buffer = Buffer.from(pdfBase64, "base64");
    const pdfData = await pdf(buffer);
    const extractedText = pdfData.text;

    // 2. Call OpenAI with the text content
    const result = await client.chat.completions.create({
      model: "gpt-4o", // Use a valid model name
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant that outputs only JSON."
        },
        {
          role: "user",
          content: `Analyze this text and create 15 flashcards and 15 MCQs: ${extractedText}
          
          Respond ONLY in JSON with this structure:
          {
            "flashcards": [{"q": "string", "a": "string"}],
            "mcqs": [{"q": "string", "options": ["a","b","c","d"], "answer": 0}]
          }`
        }
      ],
      response_format: { type: "json_object" } // Forces the model to return valid JSON
    });

    return JSON.parse(result.choices[0].message.content);
  } catch (error) {
    console.error("OpenAI Error:", error);
    throw error; 
  }
}