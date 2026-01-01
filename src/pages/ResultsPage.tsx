import { useApp } from '../context/AppContext';
import { useI18n } from '../i18n/I18nContext';
import { Card, Button } from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import { Home, RefreshCw, Check, X } from 'lucide-react';

export const ResultsPage = () => {
    const { currentSession, startSession } = useApp();
    const { t } = useI18n();
    const navigate = useNavigate();

    if (!currentSession) {
        // If no session, go home
        return (
            <div className="flex-col items-center justify-center p-8">
                <Button onClick={() => navigate('/')}>{t('results.backHome')}</Button>
            </div>
        );
    }

    const exercises = currentSession.exercises;
    const total = exercises.length;
    const correct = exercises.filter(e => e.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    const totalTime = currentSession.endTime && currentSession.startTime
        ? (currentSession.endTime - currentSession.startTime) / 1000
        : 0;

    const handleRestart = () => {
        startSession();
        navigate('/exercise');
    };

    return (
        <div className="flex-col items-center" style={{ gap: '2rem' }}>
            <h1>{t('results.title')}</h1>

            <div className="grid-2 w-full">
                <Card className="flex-col items-center justify-center">
                    <div style={{ fontSize: '3rem', fontWeight: 'bold', color: 'hsl(var(--color-primary))' }}>
                        {accuracy}%
                    </div>
                    <p>{t('results.accuracy')}</p>
                </Card>
                <Card className="flex-col items-center justify-center">
                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                        {totalTime.toFixed(1)}s
                    </div>
                    <p>{t('results.totalTime')}</p>
                </Card>
            </div>

            <div className="flex-row w-full justify-between" style={{ padding: '0 1rem' }}>
                <div className="text-center">
                    <h3 style={{ color: 'hsl(var(--color-success))' }}>{correct}</h3>
                    <p>{t('results.correct')}</p>
                </div>
                <div className="text-center">
                    <h3 style={{ color: 'hsl(var(--color-danger))' }}>{total - correct}</h3>
                    <p>{t('results.incorrect')}</p>
                </div>
            </div>

            {/* Review List */}
            <Card className="w-full flex-col" style={{ gap: '0.5rem', maxHeight: '300px', overflowY: 'auto' }}>
                {exercises.map((ex, i) => (
                    <div key={i} className="flex-row justify-between items-center" style={{
                        padding: '0.5rem',
                        borderBottom: '1px solid hsl(var(--fg-secondary) / 0.1)'
                    }}>
                        <div className="flex-row items-center">
                            {ex.isCorrect ? <Check size={16} color="hsl(var(--color-success))" /> : <X size={16} color="hsl(var(--color-danger))" />}
                            <span style={{ fontWeight: 500 }}>{ex.question}</span>
                        </div>
                        <div className="flex-row items-center" style={{ gap: '1rem' }}>
                            {!ex.isCorrect && <span style={{ color: 'hsl(var(--fg-secondary))', textDecoration: 'line-through' }}>{ex.userAnswer}</span>}
                            <span style={{ color: ex.isCorrect ? 'inherit' : 'hsl(var(--color-success))' }}>{ex.correctAnswer}</span>
                            <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>{ex.timeTakenSeconds.toFixed(1)}s</span>
                        </div>
                    </div>
                ))}
            </Card>

            <div className="flex-row w-full">
                <Button variant="secondary" onClick={() => navigate('/')} fullWidth>
                    <Home size={20} /> {t('results.backHome')}
                </Button>
                <Button variant="primary" onClick={handleRestart} fullWidth>
                    <RefreshCw size={20} /> {t('config.start')}
                </Button>
            </div>
        </div>
    );
};
