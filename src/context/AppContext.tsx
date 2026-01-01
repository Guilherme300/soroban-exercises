import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Difficulty, type Operation } from '../core/difficulty-rules';

export type TimerMode = 'stopwatch' | 'countdown' | 'none';

export interface AppConfig {
    difficulty: Difficulty;
    operations: Operation[];
    timerMode: TimerMode;
    timeLimitSeconds: number; // For countdown
}

export interface ExerciseResult {
    question: string;
    userAnswer: number;
    correctAnswer: number;
    isCorrect: boolean;
    timeTakenSeconds: number;
    timestamp: number;
}

export interface SessionData {
    config: AppConfig;
    exercises: ExerciseResult[];
    startTime: number;
    endTime?: number;
}

export interface HistoryEntry {
    id: string;
    date: string; // ISO string
    config: AppConfig;
    totalTimeSeconds: number;
    correctCount: number;
    incorrectCount: number;
    accuracy: number;
}

interface AppContextType {
    config: AppConfig;
    setConfig: React.Dispatch<React.SetStateAction<AppConfig>>;

    currentSession: SessionData | null;
    startSession: () => void;
    addExerciseResult: (result: ExerciseResult) => void;
    endSession: () => void;

    history: HistoryEntry[];
    clearHistory: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'soroban_history_v1';

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [config, setConfig] = useState<AppConfig>({
        difficulty: 'easy',
        operations: ['addition'],
        timerMode: 'none',
        timeLimitSeconds: 60,
    });

    const [currentSession, setCurrentSession] = useState<SessionData | null>(null);
    const [history, setHistory] = useState<HistoryEntry[]>([]);

    // Load history on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setHistory(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
    }, []);

    const saveHistory = (newHistory: HistoryEntry[]) => {
        setHistory(newHistory);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    };

    const startSession = () => {
        setCurrentSession({
            config: { ...config }, // snapshot
            exercises: [],
            startTime: Date.now(),
        });
    };

    const addExerciseResult = (result: ExerciseResult) => {
        if (!currentSession) return;
        setCurrentSession(prev => {
            if (!prev) return null;
            return {
                ...prev,
                exercises: [...prev.exercises, result]
            };
        });
    };

    const endSession = () => {
        if (!currentSession) return;

        const end = Date.now();
        const durationTotal = (end - currentSession.startTime) / 1000;

        // Calculate stats
        const correct = currentSession.exercises.filter(e => e.isCorrect).length;
        const total = currentSession.exercises.length;
        const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

        const entry: HistoryEntry = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            config: currentSession.config,
            totalTimeSeconds: durationTotal,
            correctCount: correct,
            incorrectCount: total - correct,
            accuracy,
        };

        saveHistory([entry, ...history]);
        // currentSession remains available for Results page to display details vs history
        // We mark it as ended by setting endTime
        setCurrentSession(prev => prev ? { ...prev, endTime: end } : null);
    };

    const clearHistory = () => {
        saveHistory([]);
    };

    return (
        <AppContext.Provider value={{
            config, setConfig,
            currentSession, startSession, addExerciseResult, endSession,
            history, clearHistory
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
