import React, { type ReactNode } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { Globe } from 'lucide-react';

export const Layout = ({ children }: { children: ReactNode }) => {
    const { t, language, setLanguage } = useI18n();

    const toggleLang = () => {
        setLanguage(language === 'pt' ? 'en' : 'pt');
    };

    return (
        <div className="flex-col" style={{ minHeight: '100vh' }}>
            <header className="container flex-row justify-between" style={{ padding: 'var(--space-lg) var(--space-md)' }}>
                <h3 style={{ margin: 0 }}>🧮 {t('appTitle')}</h3>
                <button className="btn btn-ghost btn-icon" onClick={toggleLang} title="Switch Language">
                    <Globe size={20} />
                    <span style={{ fontSize: '0.8rem', textTransform: 'uppercase' }}>{language}</span>
                </button>
            </header>
            <main className="container animate-fade-in" style={{ flex: 1 }}>
                {children}
            </main>
            <footer className="container text-center" style={{ padding: 'var(--space-xl) 0', opacity: 0.5 }}>
                <p style={{ fontSize: '0.8rem' }}>Soroban Practice &copy; {new Date().getFullYear()}</p>
            </footer>
        </div>
    );
};

export const Card = ({ children, className = '', style }: { children: ReactNode, className?: string, style?: React.CSSProperties }) => (
    <div className={`card ${className}`} style={style}>
        {children}
    </div>
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost';
    fullWidth?: boolean;
}

export const Button = ({ children, variant = 'primary', fullWidth, className = '', ...props }: ButtonProps) => {
    const baseClass = `btn btn-${variant}`;
    const widthClass = fullWidth ? 'w-full' : '';
    return (
        <button className={`${baseClass} ${widthClass} ${className}`} {...props}>
            {children}
        </button>
    );
};
