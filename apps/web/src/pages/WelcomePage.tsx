import { useMutation } from '@tanstack/react-query';
import { ArrowRight, IdCard, ScanFace } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { Brand } from '../components/Brand';
import { supportedLanguages } from '../i18n';
import { useSessionStore } from '../stores/session-store';

export function WelcomePage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const language = (i18n.resolvedLanguage ?? 'ko').split('-')[0];
  const setTokens = useSessionStore((state) => state.setTokens);
  const guestMutation = useMutation({
    mutationFn: () => wayoApi.createGuest(language),
    onSuccess: (session) => {
      setTokens(session.accessToken, session.refreshToken);
      navigate('/traveler');
    },
  });

  return (
    <AppShell>
      <section className="welcome-page page-padding">
        <div className="language-switcher" aria-label={t('welcome.language')}>
          {supportedLanguages.map((item) => (
            <button key={item.value} className={language === item.value ? 'active' : ''} onClick={() => void i18n.changeLanguage(item.value)}>{item.label}</button>
          ))}
        </div>

        <div className="welcome-page__intro">
          <Brand />
          <p className="eyebrow">{t('welcome.eyebrow')}</p>
          <h1>{t('welcome.headline')}</h1>
          <p className="body-copy">{t('welcome.description')}</p>
        </div>

        <div className="welcome-visual" aria-hidden="true">
          <div className="welcome-visual__photo" />
          <div className="arrival-stamp">
            <ScanFace size={17} />
            <span><strong>{t('welcome.smartArrival')}</strong>{t('welcome.ready')}</span>
          </div>
        </div>

        <div className="welcome-actions">
          <button className="button button--primary" disabled={guestMutation.isPending} onClick={() => guestMutation.mutate()}>
            {guestMutation.isPending ? t('welcome.creating') : t('welcome.guest')} <ArrowRight size={16} />
          </button>
          <button className="button button--secondary" disabled title={t('welcome.partnerTitle')}>
            <IdCard size={19} /> {t('welcome.passport')}
          </button>
          <button className="button button--secondary" disabled title={t('welcome.oauthTitle')}>
            <span className="google-g">G</span> {t('welcome.google')}
          </button>
          {guestMutation.isError && <p className="form-error">{t('welcome.error')}</p>}
        </div>
      </section>
    </AppShell>
  );
}
