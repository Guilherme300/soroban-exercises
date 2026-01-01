import { useApp } from '../context/AppContext';
import { useI18n } from '../i18n/I18nContext';
import { Card, Button } from '../components/Layout';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2 } from 'lucide-react';

export const HistoryPage = () => {
    const { history, clearHistory } = useApp();
    const { t } = useI18n();
    const navigate = useNavigate();

    return (
        <div className="flex-col" style={{ gap: '1.5rem' }}>
            <div className="flex-row justify-between items-center">
                <Button variant="ghost" onClick={() => navigate('/')} style={{ paddingLeft: 0 }}>
                    <ArrowLeft size={20} /> {t('nav.config')}
                </Button>
                <h1>{t('history.title')}</h1>
                <div style={{ width: 40 }} />
            </div>

            {history.length === 0 ? (
                <div className="text-center" style={{ padding: '3rem', opacity: 0.5 }}>
                    <p>{t('history.noData')}</p>
                </div>
            ) : (
                <div className="flex-col">
                    {history.map((entry) => (
                        <Card key={entry.id} className="flex-col" style={{ padding: '1rem' }}>
                            <div className="flex-row justify-between" style={{ borderBottom: '1px solid hsl(var(--fg-secondary) / 0.1)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                                    {new Date(entry.date).toLocaleString()}
                                </span>
                                <span style={{ fontWeight: 'bold', color: entry.accuracy >= 80 ? 'hsl(var(--color-success))' : 'hsl(var(--color-warning))' }}>
                                    {entry.accuracy}%
                                </span>
                            </div>

                            <div className="grid-2" style={{ fontSize: '0.9rem' }}>
                                <div>
                                    <span style={{ opacity: 0.7 }}>Mode: </span>
                                    <strong style={{ textTransform: 'capitalize' }}>{entry.config.difficulty}</strong>
                                </div>
                                <div>
                                    <span style={{ opacity: 0.7 }}>Time: </span>
                                    <strong>{entry.totalTimeSeconds.toFixed(0)}s</strong>
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <span style={{ opacity: 0.7 }}>Ops: </span>
                                    {entry.config.operations.map(op => (
                                        <span key={op} style={{
                                            display: 'inline-block',
                                            padding: '2px 6px',
                                            background: 'hsl(var(--bg-input))',
                                            borderRadius: 4,
                                            marginRight: 4,
                                            fontSize: '0.8rem'
                                        }}>
                                            {t(`config.op${op.slice(0, 3).charAt(0).toUpperCase() + op.slice(0, 3).substring(1)}`)}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    ))}

                    <Button variant="ghost" onClick={clearHistory} style={{ color: 'hsl(var(--color-danger))', alignSelf: 'center' }}>
                        <Trash2 size={16} /> {t('history.clear')}
                    </Button>
                </div>
            )}
        </div>
    );
};
