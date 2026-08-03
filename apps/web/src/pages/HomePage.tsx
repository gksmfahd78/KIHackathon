import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Bell, ChevronRight, Clock3, CreditCard, MessageSquareText, Plane, Route, ScanFace } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { languageLocale, supportedLanguages } from '../i18n';
import type { IntegrationStatus } from '../types/api';

const languageMarks = { ko: 'KO', en: 'EN', zh: '中', ja: '日' } as const;
const integrationKeys: Record<IntegrationStatus, string> = {
  PUBLIC_API: 'integration.public',
  PARTNERSHIP_REQUIRED: 'integration.partnership',
  CONTRACT_REQUIRED: 'integration.contract',
  MOCK_ONLY: 'integration.mock',
  NOT_CONFIRMED: 'integration.unconfirmed',
};

export function HomePage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const language = (i18n.resolvedLanguage ?? 'ko').split('-')[0] as keyof typeof languageMarks;
  const locale = languageLocale(language);
  const profileQuery = useQuery({ queryKey: queryKeys.me, queryFn: wayoApi.getMe });
  const tripsQuery = useQuery({ queryKey: queryKeys.trips, queryFn: wayoApi.getTrips });
  const smartPassQuery = useQuery({ queryKey: queryKeys.smartPass, queryFn: wayoApi.getSmartPassStatus });
  const languageMutation = useMutation({
    mutationFn: (preferredLanguage: string) => wayoApi.updatePreferences({ preferredLanguage }),
    onSuccess: (profile) => queryClient.setQueryData(queryKeys.me, profile),
  });
  const currentTrip = tripsQuery.data?.find((trip) => trip.status === 'ACTIVE') ?? tripsQuery.data?.find((trip) => trip.status === 'UPCOMING');
  const tripDetailQuery = useQuery({
    queryKey: queryKeys.trip(currentTrip?.id ?? ''),
    queryFn: () => wayoApi.getTrip(currentTrip!.id),
    enabled: Boolean(currentTrip),
  });
  const quickActions = [
    { title: t('home.smartPass'), detail: smartPassQuery.data ? t('home.readyCount', { ready: smartPassQuery.data.readyCount, total: smartPassQuery.data.totalCount }) : t('home.readiness'), icon: ScanFace, path: '/smartpass' },
    { title: t('home.airportRoute'), detail: currentTrip ? t('home.toDestination', { destination: currentTrip.destinationCity }) : t('home.createTripFirst'), icon: Route, path: '/route' },
    { title: t('home.myFlight'), detail: t('home.airlineRequired'), icon: Plane, path: '/flight' },
    { title: t('home.payments'), detail: t('home.paymentGuide'), icon: CreditCard, path: '/wallet' },
  ];
  const cycleLanguage = () => {
    const index = supportedLanguages.findIndex((item) => item.value === language);
    const next = supportedLanguages[(index + 1) % supportedLanguages.length];
    void i18n.changeLanguage(next.value);
    languageMutation.mutate(next.value);
  };

  return (
    <AppShell nav>
      <section className="home-page page-padding">
        <header className="home-topbar">
          <div><span>{t('home.welcome')}</span><h1>{displayName(profileQuery.data, t('common.traveler'))}</h1></div>
          <div className="home-topbar__actions">
            <button className="language-button" aria-label={t('welcome.language')} onClick={cycleLanguage}>{languageMarks[language]}</button>
            <button className="icon-button" aria-label={t('common.notifications')}><Bell size={19} /></button>
          </div>
        </header>

        {currentTrip ? <button className="trip-banner" onClick={() => navigate('/trips')}>
          <div className="trip-banner__image" />
          <div className="trip-banner__scrim" />
          <span className="trip-banner__label">{t('home.currentTrip')}</span>
          <span className="trip-banner__copy"><strong>{currentTrip.destinationCity}, {currentTrip.destinationCountry}</strong><small>{formatDate(currentTrip.startDate, locale)} - {formatDate(currentTrip.endDate, locale)} · {t('home.travelers', { count: currentTrip.participantCount })}</small></span>
          <ChevronRight className="trip-banner__arrow" size={20} />
        </button> : <button className="empty-action" onClick={() => navigate('/setup')}><strong>{t('home.noTrip')}</strong><span>{t('home.createFirst')}</span><ChevronRight size={18} /></button>}

        <button className="eta-card" onClick={() => navigate('/exit-eta')}>
          <span><small>{t('home.exitEta')}</small><strong>{t('home.check')}</strong><em>{t('home.scenarioEstimate')}</em></span>
          <span className="eta-ring"><span><Clock3 size={21} /></span></span>
        </button>

        <div className="quick-grid">
          {quickActions.map(({ title, detail, icon: Icon, path }) => (
            <button key={title} className="quick-card" onClick={() => navigate(path)}>
              <span className="quick-card__icon"><Icon size={18} /></span>
              <strong>{title}</strong>
              <small>{detail}</small>
            </button>
          ))}
        </div>

        <button className="help-card">
          <span className="help-card__icon"><MessageSquareText size={18} /></span>
          <span><strong>{t('home.help')}</strong><small>{t('home.helpDesc')}</small></span>
          <ChevronRight size={17} />
        </button>

        <div className="section-title"><span>{t('home.today')}</span><button onClick={() => navigate('/trips')}>{t('home.viewAll')}</button></div>
        <div className="journey-list">
          {tripDetailQuery.data?.itineraryItems?.length ? tripDetailQuery.data.itineraryItems.map((item) => (
            <div className="journey-item" key={item.id}><span className="journey-item__time">{formatTime(item.startsAt, locale)}</span><span><strong>{item.title}</strong><small>{t(integrationKeys[item.integrationStatus])}</small></span></div>
          )) : <div className="empty-state">{t('home.noItinerary')}</div>}
        </div>
      </section>
    </AppShell>
  );
}

function displayName(profile: { email: string; displayName: string } | undefined, guestLabel: string) {
  return !profile || profile.email.startsWith('guest-') ? guestLabel : profile.displayName;
}

function formatDate(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }).format(new Date(value));
}

function formatTime(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(value));
}
