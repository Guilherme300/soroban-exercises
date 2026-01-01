export type Operation = 'addition' | 'subtraction' | 'multiplication' | 'division';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface DifficultyConfig {
    minNumber: number;
    maxNumber: number; // for addition/subtraction
    maxFactor: number; // for multiplication/division components
    stepCount: number; // how many numbers to operate on (e.g., 2 numbers = 1 step)
}

export const DIFFICULTY_SETTINGS: Record<Difficulty, DifficultyConfig> = {
    easy: {
        minNumber: 1,
        maxNumber: 15,
        maxFactor: 9,
        stepCount: 2, // A + B
    },
    medium: {
        minNumber: 10,
        maxNumber: 99,
        maxFactor: 20,
        stepCount: 3, // A + B + C (or similar variants)
    },
    hard: {
        minNumber: 100,
        maxNumber: 999,
        maxFactor: 99,
        stepCount: 4, // A + B - C + D
    },
};
