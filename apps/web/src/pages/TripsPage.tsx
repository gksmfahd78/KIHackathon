import { useQuery } from '@tanstack/react-query';
import { CalendarDays, ChevronRight, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { languageLocale } from '../i18n';

export function TripsPage() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const tripsQuery = useQuery({ queryKey: queryKeys.trips, queryFn: wayoApi.getTrips });

  return (
    <AppShell nav>
      <section className="page-padding page-stack trips-page">
        <PageHeader title={t('trips.title')} subtitle={t('trips.subtitle')} back={false} />
        {tripsQuery.isPending && <div className="empty-state">{t('trips.loading')}</div>}
        {tripsQuery.isError && <div className="error-state">{t('trips.error')}</div>}
        {tripsQuery.data?.map((trip) => (
          <button className="active-trip-card trip-list-card" key={trip.id} onClick={() => navigate('/home')}>
            <div className="active-trip-card__image" />
            <div className="active-trip-card__content">
              <span>{t(`status.${trip.status}`)}</span>
              <h2>{trip.destinationCity}, {trip.destinationCountry}</h2>
              <p><CalendarDays size={14} /> {format(trip.startDate, languageLocale(i18n.resolvedLanguage))} - {format(trip.endDate, languageLocale(i18n.resolvedLanguage))} · {t('trips.travelers', { count: trip.participantCount })}</p>
            </div>
            <ChevronRight size={18} />
          </button>
        ))}
        {!tripsQuery.isPending && !tripsQuery.data?.length && <button className="empty-action" onClick={() => navigate('/setup')}><MapPin size={18} /><strong>{t('trips.create')}</strong><ChevronRight size={18} /></button>}
      </section>
    </AppShell>
  );
}

function format(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }).format(new Date(value));
}
