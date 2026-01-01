import { createContext, useContext, useState, type ReactNode } from 'react';

type Language = 'pt' | 'en';

type Translations = {
    [key: string]: string | Translations;
};

const translations: Record<Language, Translations> = {
    pt: {
        appTitle: 'Prática de Soroban',
        config: {
            title: 'Configuração',
            difficulty: 'Dificuldade',
            operations: 'Operações',
            timerMode: 'Modo de Tempo',
            start: 'Começar',
            diffEasy: 'Fácil',
            diffMedium: 'Médio',
            diffHard: 'Difícil',
            opAdd: 'Adição',
            opSub: 'Subtração',
            opMul: 'Multiplicação',
            opDiv: 'Divisão',
            modeStopwatch: 'Cronômetro',
            modeCountdown: 'Contagem Regressiva',
            modeNone: 'Sem Tempo',
            timeLimit: 'Tempo Limite (segundos)',
        },
        exercise: {
            submit: 'Enviar',
            next: 'Próximo',
            finish: 'Encerrar Sessão',
            correct: 'Correto!',
            incorrect: 'Incorreto',
            answerWas: 'A resposta era',
            time: 'Tempo',
        },
        results: {
            title: 'Semana Concluída',
            totalTime: 'Tempo Total',
            correct: 'Acertos',
            incorrect: 'Erros',
            accuracy: 'Precisão',
            backHome: 'Voltar ao Início',
        },
        history: {
            title: 'Histórico',
            date: 'Data',
            noData: 'Nenhuma sessão registrada.',
            clear: 'Limpar Histórico',
        },
        nav: {
            config: 'Início',
            history: 'Histórico',
        }
    },
    en: {
        appTitle: 'Soroban Practice',
        config: {
            title: 'Configuration',
            difficulty: 'Difficulty',
            operations: 'Operations',
            timerMode: 'Timer Mode',
            start: 'Start',
            diffEasy: 'Easy',
            diffMedium: 'Medium',
            diffHard: 'Hard',
            opAdd: 'Addition',
            opSub: 'Subtraction',
            opMul: 'Multiplication',
            opDiv: 'Division',
            modeStopwatch: 'Stopwatch',
            modeCountdown: 'Countdown',
            modeNone: 'No Timer',
            timeLimit: 'Time Limit (seconds)',
        },
        exercise: {
            submit: 'Submit',
            next: 'Next',
            finish: 'End Session',
            correct: 'Correct!',
            incorrect: 'Incorrect',
            answerWas: 'The answer was',
            time: 'Time',
        },
        results: {
            title: 'Session Complete',
            totalTime: 'Total Time',
            correct: 'Correct',
            incorrect: 'Incorrect',
            accuracy: 'Accuracy',
            backHome: 'Back to Start',
        },
        history: {
            title: 'History',
            date: 'Date',
            noData: 'No sessions recorded.',
            clear: 'Clear History',
        },
        nav: {
            config: 'Home',
            history: 'History',
        }
    }
};

interface I18nContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (path: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
    const [language, setLanguage] = useState<Language>('pt');

    const t = (path: string): string => {
        const keys = path.split('.');
        let current: any = translations[language];

        for (const key of keys) {
            if (current[key] === undefined) return path;
            current = current[key];
        }

        return typeof current === 'string' ? current : path;
    };

    return (
        <I18nContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </I18nContext.Provider>
    );
};

export const useI18n = () => {
    const context = useContext(I18nContext);
    if (!context) {
        throw new Error('useI18n must be used within an I18nProvider');
    }
    return context;
};
