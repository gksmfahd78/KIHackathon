import { BusFront, CarFront, Check, MapPin, Navigation, TrainFront } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { IntegrationNotice } from '../components/IntegrationNotice';
import { PageHeader } from '../components/PageHeader';
import { languageLocale } from '../i18n';

const routeIcons = { TRAIN: TrainFront, BUS: BusFront, TAXI: CarFront };
const routeModeKeys = { TRAIN: 'route.train', BUS: 'route.bus', TAXI: 'route.taxi' } as const;

export function RoutePage() {
  const { t, i18n } = useTranslation();
  const tripsQuery = useQuery({ queryKey: queryKeys.trips, queryFn: wayoApi.getTrips });
  const currentTrip = tripsQuery.data?.find((trip) => ['ACTIVE', 'UPCOMING'].includes(trip.status));
  const destination = currentTrip?.destinationCity ?? '';
  const routesQuery = useQuery({ queryKey: queryKeys.routes(destination), queryFn: () => wayoApi.getRoutes(destination), enabled: Boolean(destination) });
  const [selected, setSelected] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const selectedId = selected ?? routesQuery.data?.recommendedRouteId;
  const selectedRoute = routesQuery.data?.routes.find((route) => route.id === selectedId);

  return (
    <AppShell>
      <section className="page-padding page-stack detail-page">
        <PageHeader title={t('route.title')} subtitle={destination ? t('route.subtitle', { destination }) : t('route.noTrip')} />
        {routesQuery.isPending && destination && <div className="empty-state">{t('route.loading')}</div>}
        {routesQuery.isError && <div className="error-state">{t('route.error')}</div>}
        {!destination && <button className="empty-action" onClick={() => window.history.back()}><MapPin size={18} /><strong>{t('route.destinationRequired')}</strong></button>}
        {routesQuery.data && <>
        <div className="route-map" aria-label={t('route.map')}>
          <div className="route-map__road road-a" />
          <div className="route-map__road road-b" />
          <div className="route-map__line" />
          <span className="route-map__pin pin-a"><Navigation size={14} /></span>
          <span className="route-map__pin pin-b"><MapPin size={15} /></span>
          <span className="route-map__label label-a">ICN T2</span>
          <span className="route-map__label label-b">{destination}</span>
        </div>
        <div className="route-options">
          {routesQuery.data.routes.map((route) => {
            const Icon = routeIcons[route.mode];
            return <button key={route.id} className={selectedId === route.id ? 'active' : ''} onClick={() => setSelected(route.id)}>
              <Icon size={17} /><strong>{t('route.minutes', { count: route.durationMinutes, defaultValue: `${route.durationMinutes} min` })}</strong><small>{t(routeModeKeys[route.mode])}</small>
            </button>
          })}
        </div>
        <div className="route-steps timeline">
          <div className="timeline__item active"><span>1</span><div><strong>{t('route.airport')}</strong><small>{selectedRoute && t('route.startBy', { mode: t(routeModeKeys[selectedRoute.mode]) })}</small></div></div>
          <div className="timeline__item active"><span>2</span><div><strong>{destination}</strong><small>{t('route.transfersFare', { transfers: selectedRoute?.transfers ?? 0, fare: selectedRoute?.fareKrw.toLocaleString(languageLocale(i18n.resolvedLanguage)) ?? '0' })}</small></div></div>
        </div>
        <IntegrationNotice status={routesQuery.data.integrationStatus} provider={routesQuery.data.provider} observedAt={routesQuery.data.observedAt} />
        <button className={`button ${started ? 'button--success' : 'button--primary'} sticky-action`} onClick={() => setStarted(true)}>
          {started ? <><Check size={18} /> {t('route.started')}</> : <><Navigation size={18} /> {t('route.start')}</>}
        </button>
        </>}
      </section>
    </AppShell>
  );
}
