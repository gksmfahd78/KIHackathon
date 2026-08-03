import { useQuery } from '@tanstack/react-query';
import { CreditCard, Info } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { IntegrationNotice } from '../components/IntegrationNotice';
import { PageHeader } from '../components/PageHeader';

export function WalletPage() {
  const { t } = useTranslation();
  const guideQuery = useQuery({ queryKey: queryKeys.paymentGuide, queryFn: wayoApi.getPaymentGuide });
  const guide = guideQuery.data;

  return (
    <AppShell nav>
      <section className="page-padding page-stack detail-page">
        <PageHeader title={t('wallet.title')} subtitle={t('wallet.subtitle')} back={false} />
        {guideQuery.isPending && <div className="empty-state">{t('wallet.loading')}</div>}
        {guideQuery.isError && <div className="error-state">{t('wallet.error')}</div>}
        {guide && <>
        <div className="payment-summary"><CreditCard size={24} /><span><strong>{t('wallet.foreignCards', { status: t(`wallet.acceptance.${guide.foreignCards.acceptance}`, { defaultValue: guide.foreignCards.acceptance.toLowerCase() }) })}</strong><small>{t('wallet.transit', { country: guide.country, name: guide.transitCard.name })}</small></span></div>
        <div className="section-title"><span>{t('wallet.tips')}</span></div>
        <div className="tips-list">
          <div><Info size={17} /><span>{guide.foreignCards.smallVendorsMayRequireCash ? t('wallet.smallCash') : t('wallet.cardsAccepted')}</span></div>
          <div><Info size={17} /><span>{guide.transitCard.cashTopUpRecommended ? t('wallet.cashTopup', { name: guide.transitCard.name }) : t('wallet.cardTopup', { name: guide.transitCard.name })}</span></div>
        </div>
        <IntegrationNotice status={guide.integrationStatus} provider={guide.provider} observedAt={guide.observedAt} />
        <div className="info-note"><strong>{t('wallet.noCards')}</strong><span>{t('wallet.providerRequired')}</span></div>
        </>}
      </section>
    </AppShell>
  );
}
