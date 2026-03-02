const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateStudyMaterial(pdfBase64) {
    const model = genAI.getGenerativeModel({ 
        model: "gemini-3-flash-preview",
        generationConfig: { responseMimeType: "application/json" }
    });

    // Explicitly define the schema in the prompt
    const prompt = `
        Analyze the attached PDF and extract key concepts.
        Generate 15 Flashcards and 15 Multiple Choice Questions (MCQs).
        
        YOU MUST RETURN JSON IN THIS EXACT FORMAT:
        {
          "flashcards": [
            { "question": "string", "answer": "string" }
          ],
          "mcqs": [
            { 
              "question": "string", 
              "options": ["string", "string", "string", "string"], 
              "correctAnswer": "string" 
            }
          ]
        }
    `;

    const result = await model.generateContent([
        { inlineData: { data: pdfBase64, mimeType: "application/pdf" } },
        { text: prompt }
    ]);

    const responseText = result.response.text();
    return JSON.parse(responseText);
}
module.exports = { generateStudyMaterial };