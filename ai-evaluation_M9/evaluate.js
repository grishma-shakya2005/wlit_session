import {ai, model, systemInstructions} from './assistant.js';

const testCases = [
    {
        question: 'what is 2*89+(36-12)/2 ?',
        expected: '190'
    },
    {
        question: 'What is the capital of UAE ?',
        expected: 'Abu Dhabi'
    },
    {
        question: 'Today date ?',
        expected: 'November, 2026'
    }
];

async function evaluateAssistant(question) {
    const response = await ai.models.generateContent({
        model: model,
        contents: question,
        config:{
            systemInstructions: systemInstructions,
        },
    });
    return response.text;
}


async function runTests() {
    let passsed = 0;
    for (const test of testCases) {
        const response = await evaluateAssistant(test.question);

        const ok = response.toLowerCase()
            .includes(test.expected.toLowerCase());

        console.log('\nQuestion:', test.question);
        console.log('Response:', response);
        console.log('Results: ', ok ? 'PASS' : 'FAIL');
        if(ok) passsed++;
    }

    console.log('\n------------------------------------');
    console.log(`Passed: ${passsed} / ${testCases.length}`);
    console.log(`Pass Rate: ${(passsed / testCases.length) * 100}%`);

}

runTests();

