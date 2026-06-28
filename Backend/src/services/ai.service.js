const { GoogleGenAI } = require("@google/genai");
const {z} = require("zod")
const {zodToJsonSchema} = require("zod-to-json-schema")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const InterviewReportSchema = z.object({
    technicalQuestions:
})

async function generateInterviewReport(resume, selfDescription, jobDeciption) {
    
}

module.exports = generateContent