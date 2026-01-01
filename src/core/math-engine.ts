import { type Difficulty, DIFFICULTY_SETTINGS, type Operation } from './difficulty-rules';

export interface Exercise {
    question: string;
    answer: number;
}

const getRandomInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomOp = (ops: Operation[]): Operation =>
    ops[getRandomInt(0, ops.length - 1)];

export const generateExercise = (
    difficulty: Difficulty,
    selectedOps: Operation[]
): Exercise => {
    const config = DIFFICULTY_SETTINGS[difficulty];
    const operations: Operation[] = selectedOps.length > 0 ? selectedOps : ['addition'];

    const firstOp = getRandomOp(operations);

    let val1 = 0;
    let val2 = 0;

    if (config.stepCount === 2) {
        switch (firstOp) {
            case 'addition':
                val1 = getRandomInt(config.minNumber, config.maxNumber);
                val2 = getRandomInt(config.minNumber, config.maxNumber);
                return { question: `${val1} + ${val2}`, answer: val1 + val2 };

            case 'subtraction':
                val1 = getRandomInt(config.minNumber, config.maxNumber);
                val2 = getRandomInt(config.minNumber, val1);
                return { question: `${val1} - ${val2}`, answer: val1 - val2 };

            case 'multiplication':
                val1 = getRandomInt(2, config.maxFactor);
                val2 = getRandomInt(2, 9);
                if (difficulty === 'hard') val2 = getRandomInt(2, config.maxFactor);
                return { question: `${val1} × ${val2}`, answer: val1 * val2 };

            case 'division':
                val2 = getRandomInt(2, difficulty === 'easy' ? 9 : 12);
                const result = getRandomInt(2, config.maxFactor);
                val1 = val2 * result;
                return { question: `${val1} ÷ ${val2}`, answer: result };
        }
    }

    // Multi-step
    if (operations.every(op => op === 'addition' || op === 'subtraction')) {
        let parts: (string | number)[] = []; // Explicit type helps
        let runningTotal = 0;

        // First number
        let num = getRandomInt(config.minNumber, config.maxNumber);
        parts.push(num);
        runningTotal = num;

        for (let i = 1; i < config.stepCount; i++) {
            const op = getRandomOp(operations);
            const nextNum = getRandomInt(config.minNumber, config.maxNumber);

            if (op === 'addition') {
                parts.push('+', nextNum);
                runningTotal += nextNum;
            } else {
                parts.push('-', nextNum);
                runningTotal -= nextNum;
            }
        }

        return { question: parts.join(' '), answer: runningTotal };
    }

    // Mixed Op
    const op1 = getRandomOp(operations);
    const op2 = getRandomOp(operations);

    // (A op1 B)
    let a = getRandomInt(config.minNumber, config.maxNumber);
    let b = getRandomInt(1, config.maxFactor);
    if (op1 === 'multiplication' || op1 === 'division') {
        a = getRandomInt(2, 20);
    }

    let inter = 0;
    let str1 = "";

    if (op1 === 'addition') { inter = a + b; str1 = `${a} + ${b}`; }
    else if (op1 === 'subtraction') { inter = a - b; str1 = `${a} - ${b}`; }
    else if (op1 === 'multiplication') { inter = a * b; str1 = `${a} × ${b}`; }
    else if (op1 === 'division') {
        b = getRandomInt(2, 9);
        inter = getRandomInt(2, 12);
        a = b * inter;
        str1 = `${a} ÷ ${b}`;
    } else {
        // Fallback
        inter = a + b; str1 = `${a} + ${b}`;
    }

    // op2 with 'inter' and 'c'
    const c = getRandomInt(1, config.maxFactor);
    let finalAns = 0;
    let finalStr = "";

    const needsParens = (op1 === 'addition' || op1 === 'subtraction') && (op2 === 'multiplication' || op2 === 'division');
    const part1 = needsParens ? `(${str1})` : str1;

    if (op2 === 'addition') {
        finalAns = inter + c;
        finalStr = `${part1} + ${c}`;
    } else if (op2 === 'subtraction') {
        finalAns = inter - c;
        finalStr = `${part1} - ${c}`;
    } else if (op2 === 'multiplication') {
        finalAns = inter * c;
        finalStr = `${part1} × ${c}`;
    } else {
        const factors = [];
        for (let i = 2; i <= Math.abs(inter); i++) {
            if (inter % i === 0) factors.push(i);
        }
        if (factors.length > 0) {
            const validC = factors[getRandomInt(0, factors.length - 1)];
            finalAns = inter / validC;
            finalStr = `${part1} ÷ ${validC}`;
        } else {
            finalAns = inter + c;
            finalStr = `${part1} + ${c}`;
        }
    }

    return { question: finalStr, answer: finalAns };
};
