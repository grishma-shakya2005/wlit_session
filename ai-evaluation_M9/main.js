import {ai, model, systemInstructions} from './assistant.js';

async function main(){
    const response = await ai.models.generateContent({
        model: model,
        contents: 'Who is the current home minister of nepal, 2026 ?',
        config:{
            systemInstructions: systemInstructions,
            responseMimeType: 'application/json',
            responseSchema: {
                type: 'object',
                properties: {
                    question:{
                        type: 'string',
                    },
                    answer:{
                        type: 'string',
                    }
                },
                required: ['question', 'answer']
            }
        }
    });

const result = JSON.parse(response.text);
console.log('\nQuestion:', result.question);
console.log('\nAnswer:', result.answer);
}

main();