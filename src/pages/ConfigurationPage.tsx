import React from 'react';
import { useApp } from '../context/AppContext';
import { useI18n } from '../i18n/I18nContext';
import { Button, Card } from '../components/Layout';
import { type Difficulty, type Operation } from '../core/difficulty-rules';
import { type TimerMode } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Play, History as HistoryIcon, Check, Plus, Minus, X, Divide, Clock } from 'lucide-react';

export const ConfigurationPage = () => {
    const { config, setConfig, startSession } = useApp();
    const { t } = useI18n();
    const navigate = useNavigate();

    const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];
    const operations: { id: Operation, label: string, icon: React.ReactNode }[] = [
        { id: 'addition', label: 'opAdd', icon: <Plus size={18} /> },
        { id: 'subtraction', label: 'opSub', icon: <Minus size={18} /> },
        { id: 'multiplication', label: 'opMul', icon: <X size={18} /> },
        { id: 'division', label: 'opDiv', icon: <Divide size={18} /> },
    ];
    const timerModes: { id: TimerMode, label: string }[] = [
        { id: 'none', label: 'modeNone' },
        { id: 'stopwatch', label: 'modeStopwatch' },
        { id: 'countdown', label: 'modeCountdown' },
    ];

    const handleStart = () => {
        startSession();
        navigate('/exercise');
    };

    const toggleOp = (op: Operation) => {
        const current = config.operations;
        if (current.includes(op)) {
            if (current.length === 1) return; // Prevent empty
            setConfig({ ...config, operations: current.filter(o => o !== op) });
        } else {
            setConfig({ ...config, operations: [...current, op] });
        }
    };

    return (
        <div className="flex-col" style={{ gap: '2rem' }}>

            <div className="text-center">
                <h1>{t('config.title')}</h1>
                <p>{t('appTitle')}</p>
            </div>

            <Card className="flex-col">
                {/* Difficulty */}
                <section>
                    <h3>{t('config.difficulty')}</h3>
                    <div className="grid-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '1rem' }}>
                        {difficulties.map(d => (
                            <Button
                                key={d}
                                variant={config.difficulty === d ? 'primary' : 'secondary'}
                                onClick={() => setConfig({ ...config, difficulty: d })}
                            >
                                {t(`config.diff${d.charAt(0).toUpperCase() + d.slice(1)}`)}
                            </Button>
                        ))}
                    </div>
                </section>

                {/* Operations */}
                <section>
                    <h3>{t('config.operations')}</h3>
                    <div className="grid-2" style={{ gridTemplateColumns: '1fr 1fr', marginTop: '1rem' }}>
                        {operations.map(op => {
                            const active = config.operations.includes(op.id);
                            return (
                                <Button
                                    key={op.id}
                                    variant={active ? 'primary' : 'secondary'}
                                    onClick={() => toggleOp(op.id)}
                                    style={{ justifyContent: 'flex-start' }}
                                >
                                    {active ? <Check size={18} /> : <span style={{ width: 18 }} />}
                                    {op.icon}
                                    {t(`config.${op.label}`)}
                                </Button>
                            );
                        })}
                    </div>
                </section>

                {/* Timer */}
                <section>
                    <h3>{t('config.timerMode')}</h3>
                    <div className="flex-col" style={{ marginTop: '1rem' }}>
                        <div className="grid-2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                            {timerModes.map(m => (
                                <Button
                                    key={m.id}
                                    variant={config.timerMode === m.id ? 'primary' : 'secondary'}
                                    onClick={() => setConfig({ ...config, timerMode: m.id })}
                                >
                                    {t(`config.${m.label}`)}
                                </Button>
                            ))}
                        </div>

                        {config.timerMode === 'countdown' && (
                            <div className="flex-row items-center" style={{ background: 'hsl(var(--bg-input))', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                                <Clock size={20} />
                                <label style={{ flex: 1 }}>{t('config.timeLimit')}</label>
                                <input
                                    type="number"
                                    value={config.timeLimitSeconds}
                                    onChange={(e) => setConfig({ ...config, timeLimitSeconds: Number(e.target.value) })}
                                    style={{
                                        background: 'transparent',
                                        border: '1px solid hsl(var(--fg-secondary))',
                                        color: 'white',
                                        padding: '0.5rem',
                                        borderRadius: '4px',
                                        width: '80px',
                                        textAlign: 'center'
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </section>

                <div style={{ height: '1rem' }} />

                <Button variant="primary" fullWidth onClick={handleStart} style={{ padding: '1.2rem', fontSize: '1.2rem' }}>
                    <Play size={24} fill="currentColor" />
                    {t('config.start')}
                </Button>

                <Button variant="ghost" fullWidth onClick={() => navigate('/history')}>
                    <HistoryIcon size={20} />
                    {t('nav.history')}
                </Button>
            </Card>
        </div>
    );
};
