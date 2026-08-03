import { Plane } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { AppShell } from '../components/AppShell';
import { IntegrationNotice } from '../components/IntegrationNotice';
import { PageHeader } from '../components/PageHeader';

export function FlightPage() {
  const { t } = useTranslation();
  return (
    <AppShell>
      <section className="page-padding page-stack detail-page">
        <PageHeader title={t('flight.title')} subtitle={t('flight.subtitle')} />
        <div className="connection-empty"><Plane size={32} /><strong>{t('flight.empty')}</strong><span>{t('flight.emptyDesc')}</span></div>
        <IntegrationNotice status="PARTNERSHIP_REQUIRED" />
      </section>
    </AppShell>
  );
}
