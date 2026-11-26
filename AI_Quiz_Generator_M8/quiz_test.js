import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const MODEL = 'gemini-3.1-flash-lite'

const config = {
    systemInstruction: `
        You are an educational quiz generator.
        Create multiple-choice questions with four options.
        Include exactly one correct answer.
        Be creative.
        Include the difficulty level for each question.
        When the user asks a follow-up, use the earlier questions in the
        conversation as context (e.g. don't repeat them unless asked).
    `,
    temperature: 0.2,
    responseMimeType: 'application/json',
    responseSchema: {
        type: 'OBJECT',
        properties: {
            questions: {
                type: 'ARRAY',
                items: {
                    type: 'OBJECT',
                    properties: {
                        question: { type: 'STRING' },
                        options: { type: 'ARRAY', items: { type: 'STRING' } },
                        correct_answer: { type: 'STRING' },
                        difficulty: { type: 'STRING' }
                    },
                    required: ['question', 'options', 'correct_answer', 'difficulty']
                }
            }
        },
        required: ['questions']
    }
};

const firstRequest = 'Generate 3 easy questions about Artificial Intelligence.';
const followUpRequests = [];

// Reusable display function
function displayQuiz(jsonText) {
    const quiz = JSON.parse(jsonText);
    quiz.questions.forEach((q, index) => {
        console.log(`\nQuestion ${index + 1}: ${q.question}`);
        q.options.forEach((option, i) => {
            console.log(`${String.fromCharCode(65 + i)}. ${option}`);
        });
        console.log(`Correct Answer: ${q.correct_answer}`);
        console.log(`Difficulty: ${q.difficulty}`);
    });
}

async function main() {
    const history = []; 

    // First request
    history.push({ role: 'user', parts: [{ text: firstRequest }] });

    const response = await ai.models.generateContent({
        model: MODEL,
        contents: history,
        config: config,
    });
    displayQuiz(response.text);
    history.push({ role: 'model', parts: [{ text: response.text }] });

    // Follow-up requests
    for (const followUp of followUpRequests) {
        console.log(`\n\n=== Follow-up: ${followUp} ===`);
        history.push({ role: 'user', parts: [{ text: followUp }] });

        const res = await ai.models.generateContent({
            model: MODEL,
            contents: history,
            config: config,          
        });
        displayQuiz(res.text);
        history.push({ role: 'model', parts: [{ text: res.text }] });
    }
    console.log('\n\n===== FULL HISTORY =====');
    console.log(JSON.stringify(history, null, 2));
}

main();

