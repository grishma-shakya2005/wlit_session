import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import fs from 'fs';

const topic = 'Photosynthesis'
const numberOfquestions = 5;
const difficulty = 'easy';
const imagePath = 'D:\\wlit_session\\AI_Quiz_Generator\\images\\biology.jpg';
const imageData = fs.readFileSync(imagePath).toString('base64');
const resSchema = {
                type: 'OBJECT',
                properties: {
                    questions: {
                        type: 'ARRAY',
                        items: {
                            type: 'OBJECT',
                            properties: {
                                question: {
                                    type: 'STRING'
                                },
                                options: {
                                    type: 'ARRAY',
                                    items: {
                                        type: 'STRING'
                                    }
                                },
                                correct_answer: {
                                    type: 'STRING'
                                },
                                difficulty:
                                {
                                    type: 'STRING'

                                }
                            },
                            required: [
                                'question',
                                'options',
                                'correct_answer',
                                'difficulty'
                            ]
                        }
                    }
                },
                required: ['questions']
            }
const configuration = {
            // System instruction
            systemInstruction: `
                You are an educational quiz generator from the notes provided.
                Create multiple-choice questions with four options.
                Include exactly one correct answer.
                Be creative.
                Based every question only on the provided notes.
                Include the difficulty level for each question.
            `,
            // Generation settings
            temperature: 0.7,

            // Request JSON output
            responseMimeType: 'application/json',   
            
            // Define the expected JSON structure
            responseSchema: resSchema
        }
  
const prompt = [
    {text: `Attached is am image of a note. Generate ${numberOfquestions} ${difficulty} questions based on image content.`},
    {inlineData: {mimeType: 'image/jpg', data: imageData}}
];

// 1. Initialize Gemini
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

// 2. Make API request
async function main() {
    const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',

        contents: prompt,

        config: configuration,
    });

    // 3. Display Gemini's response
    const quiz = JSON.parse(response.text);

    quiz.questions.forEach((q, index) => {
        console.log(`\nQuestion ${index + 1}: ${q.question}`);

        q.options.forEach((option, i) => {
            console.log(`${String.fromCharCode(65 + i)}. ${option}`);
        });

        console.log(`Correct Answer: ${q.correct_answer}`);
        console.log(`Difficulty: ${q.difficulty}`);
    });

}

// Run the function
main();