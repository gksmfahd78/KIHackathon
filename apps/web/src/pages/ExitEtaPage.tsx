import { BellRing, Check, Circle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { IntegrationNotice } from '../components/IntegrationNotice';
import { PageHeader } from '../components/PageHeader';

const stageKeys: Record<string, string> = {
  IMMIGRATION: 'exit.immigration',
  BAGGAGE_CLAIM: 'exit.baggage',
  CUSTOMS_TO_EXIT: 'exit.customs',
};

export function ExitEtaPage() {
  const { t } = useTranslation();
  const [notified, setNotified] = useState(false);
  const [airportCode, setAirportCode] = useState('');
  const [terminal, setTerminal] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [request, setRequest] = useState<{ airportCode: string; terminal: string; flightNumber: string } | null>(null);
  const etaQuery = useQuery({
    queryKey: queryKeys.exitEta(request?.airportCode ?? '', request?.terminal ?? '', request?.flightNumber ?? ''),
    queryFn: () => wayoApi.getExitEta(request!),
    enabled: Boolean(request),
  });
  const eta = etaQuery.data;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const normalizedFlight = flightNumber.trim().toUpperCase();
    if (normalizedFlight.length >= 3) setRequest({ airportCode, terminal: terminal.trim().toUpperCase(), flightNumber: normalizedFlight });
  };

  return (
    <AppShell>
      <section className="page-padding page-stack detail-page">
        <PageHeader title={t('exit.title')} subtitle={eta ? t('exit.subtitle', { airport: eta.airportCode, terminal: eta.terminal, flight: eta.flightNumber }) : t('exit.genericSubtitle')} />
        {!request && <form className="inline-query" onSubmit={submit}>
          <label><span>{t('exit.airport')}</span><select value={airportCode} onChange={(event) => setAirportCode(event.target.value)}><option value="">{t('common.select')}</option><option value="ICN">ICN</option><option value="GMP">GMP</option></select></label>
          <label><span>{t('exit.terminal')}</span><input value={terminal} minLength={2} maxLength={4} onChange={(event) => setTerminal(event.target.value)} /></label>
          <label className="inline-query__flight"><span>{t('exit.flight')}</span><input value={flightNumber} minLength={3} maxLength={10} placeholder={t('exit.placeholder')} onChange={(event) => setFlightNumber(event.target.value)} /></label>
          <button className="button button--primary" disabled={!airportCode || terminal.trim().length < 2 || flightNumber.trim().length < 3}>{t('exit.estimate')}</button>
        </form>}
        {etaQuery.isPending && <div className="empty-state">{t('exit.calculating')}</div>}
        {etaQuery.isError && <div className="error-state">{t('exit.unavailable')}</div>}
        {eta && <>
        <button className="text-action" onClick={() => { setRequest(null); setNotified(false); }}>{t('exit.another')}</button>
        <div className="large-eta-ring">
          <div><strong>{eta.minutesToExit}</strong><span>{t('exit.minutesLabel')}</span></div>
        </div>
        <div className="timeline">
          {eta.stages.map((stage) => (
            <div key={stage.code} className={`timeline__item ${stage.status === 'COMPLETED' ? 'done' : stage.status === 'IN_PROGRESS' ? 'active' : ''}`}>
              <span>{stage.status === 'COMPLETED' ? <Check size={13} /> : <Circle size={9} fill="currentColor" />}</span>
              <div><strong>{t(stageKeys[stage.code] ?? stage.code)}</strong><small>{formatStageDetail(stage.detail, t)}{stage.detail ? ' · ' : ''}{t('exit.stageMinutes', { count: stage.minutes })}</small></div>
            </div>
          ))}
        </div>
        <IntegrationNotice status={eta.integrationStatus} provider={eta.provider} observedAt={eta.observedAt} />
        <button className={`button ${notified ? 'button--success' : 'button--primary'} sticky-action`} onClick={() => setNotified(true)}>
          {notified ? <><Check size={18} /> {t('exit.alertSet')}</> : <><BellRing size={18} /> {t('exit.notify')}</>}
        </button>
        </>}
      </section>
    </AppShell>
  );
}

function formatStageDetail(detail: string | undefined, t: (key: string, options?: Record<string, unknown>) => string) {
  const belt = detail?.match(/^Belt\s+(\d+)$/i);
  return belt ? t('exit.belt', { number: belt[1] }) : detail ?? '';
}
