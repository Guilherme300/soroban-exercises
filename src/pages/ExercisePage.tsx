import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { useI18n } from '../i18n/I18nContext';
import { generateExercise, type Exercise } from '../core/math-engine';
import { Card, Button } from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

export const ExercisePage = () => {
    const { config, currentSession, addExerciseResult, endSession } = useApp();
    const { t } = useI18n();
    const navigate = useNavigate();

    // Redirect if no session
    useEffect(() => {
        if (!currentSession) navigate('/');
    }, [currentSession, navigate]);

    const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
    const [input, setInput] = useState('');
    const [feedback, setFeedback] = useState<{ isCorrect: boolean, time: number } | null>(null);

    const exerciseStartTime = useRef<number>(Date.now());
    const inputRef = useRef<HTMLInputElement>(null);

    // Global Timer for Countdown
    const [timeLeft, setTimeLeft] = useState(config.timeLimitSeconds);

    useEffect(() => {
        // Generate first exercise
        nextProblem();
    }, []);

    useEffect(() => {
        if (config.timerMode === 'countdown' && !feedback) {
            const interval = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        handleFinish();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [config.timerMode, feedback]);

    const nextProblem = () => {
        const ex = generateExercise(config.difficulty, config.operations);
        setCurrentExercise(ex);
        setInput('');
        setFeedback(null);
        exerciseStartTime.current = Date.now();
        setTimeout(() => inputRef.current?.focus(), 50);
    };

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!currentExercise || feedback) return;

        const val = parseFloat(input); // Allow decimals if user types them, though usually int
        if (isNaN(val)) return;

        const now = Date.now();
        const timeTaken = (now - exerciseStartTime.current) / 1000;
        const isCorrect = Math.abs(val - currentExercise.answer) < 0.001; // float tolerance just in case

        addExerciseResult({
            question: currentExercise.question,
            userAnswer: val,
            correctAnswer: currentExercise.answer,
            isCorrect,
            timeTakenSeconds: timeTaken,
            timestamp: now
        });

        setFeedback({ isCorrect, time: timeTaken });
    };

    const handleFinish = () => {
        endSession();
        navigate('/results');
    };

    if (!currentExercise) return <div className="text-center">Loading...</div>;

    return (
        <div className="flex-col items-center justify-between" style={{ minHeight: '60vh' }}>

            {/* Top Bar */}
            <div className="w-full flex-row justify-between" style={{ opacity: 0.7 }}>
                <Button variant="ghost" onClick={handleFinish} style={{ padding: '0.5rem' }}>
                    <ArrowLeft size={20} />
                    {t('exercise.finish')}
                </Button>

                {config.timerMode !== 'none' && (
                    <div className="flex-row items-center font-mono" style={{ fontSize: '1.2rem', color: config.timerMode === 'countdown' && timeLeft < 10 ? 'hsl(var(--color-danger))' : 'inherit' }}>
                        <Clock size={20} />
                        {config.timerMode === 'countdown'
                            ? `${Math.floor(timeLeft / 60)}:${(timeLeft % 60).toString().padStart(2, '0')}`
                            : '⏱️' // Stopwatch tracks internally, maybe show elapsed if we want
                        }
                    </div>
                )}
            </div>

            {/* Exercise Display */}
            <div className="flex-col items-center w-full" style={{ gap: '3rem' }}>
                <div className="text-display animate-fade-in" key={currentExercise.question}>
                    {currentExercise.question}
                </div>

                {!feedback ? (
                    <form onSubmit={handleSubmit} className="w-full flex-col items-center">
                        <input
                            ref={inputRef}
                            type="number"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="?"
                            className="text-display text-center"
                            style={{
                                background: 'transparent',
                                border: 'none',
                                borderBottom: '2px solid hsl(var(--color-primary))',
                                color: 'hsl(var(--fg-primary))',
                                width: '100%',
                                maxWidth: '400px',
                                outline: 'none',
                                padding: '0.5rem'
                            }}
                            autoFocus
                        />
                        <Button type="submit" variant="primary" style={{ marginTop: '2rem', padding: '1rem 3rem', fontSize: '1.2rem' }}>
                            {t('exercise.submit')}
                        </Button>
                    </form>
                ) : (
                    <Card className="flex-col items-center animate-fade-in" style={{ borderColor: feedback.isCorrect ? 'hsl(var(--color-success))' : 'hsl(var(--color-danger))', borderWidth: 2 }}>
                        <div className="flex-row items-center" style={{ color: feedback.isCorrect ? 'hsl(var(--color-success))' : 'hsl(var(--color-danger))', fontSize: '1.5rem', fontWeight: 'bold' }}>
                            {feedback.isCorrect ? <CheckCircle size={32} /> : <XCircle size={32} />}
                            <span>{feedback.isCorrect ? t('exercise.correct') : t('exercise.incorrect')}</span>
                        </div>

                        {!feedback.isCorrect && (
                            <p style={{ fontSize: '1.2rem' }}>
                                {t('exercise.answerWas')} <strong>{currentExercise.answer}</strong>
                            </p>
                        )}

                        <p>{t('exercise.time')}: {feedback.time.toFixed(1)}s</p>

                        <div className="flex-row" style={{ marginTop: '1rem' }}>
                            <Button variant="primary" onClick={nextProblem} autoFocus>
                                {t('exercise.next')} <ArrowRight size={20} />
                            </Button>
                        </div>
                    </Card>
                )}
            </div>

            <div /> {/* Spacer */}
        </div>
    );
};
