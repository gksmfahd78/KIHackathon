import { Check, Clock3, Link2, ScanFace } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { IntegrationNotice } from '../components/IntegrationNotice';
import { PageHeader } from '../components/PageHeader';

const checkKeys: Record<string, string> = {
  PASSPORT_VERIFICATION: 'smart.passport',
  FACE_CONFIRMATION: 'smart.face',
  AIRLINE_LINK: 'smart.airline',
};

export function SmartPassPage() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const statusQuery = useQuery({ queryKey: queryKeys.smartPass, queryFn: wayoApi.getSmartPassStatus });
  const providersQuery = useQuery({ queryKey: queryKeys.smartPassProviders, queryFn: wayoApi.getSmartPassProviders });
  const linkableProvider = providersQuery.data?.find((provider) => provider.integrationStatus === 'MOCK_ONLY');
  const linkMutation = useMutation({
    mutationFn: () => wayoApi.linkSmartPass(linkableProvider!.code),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.smartPass }),
  });
  const confirmMutation = useMutation({
    mutationFn: wayoApi.confirmSmartPass,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.smartPass }),
  });
  const status = statusQuery.data;

  return (
    <AppShell>
      <section className="page-padding page-stack detail-page">
        <PageHeader title={t('smart.title')} subtitle={t('smart.subtitle')} />
        {statusQuery.isPending && <div className="empty-state">{t('smart.loading')}</div>}
        {statusQuery.isError && <div className="error-state">{t('smart.error')}</div>}
        {status && <><div className="smartpass-status">
          <div><span>{t('smart.status')}</span><strong>{t('smart.readyCount', { ready: status.readyCount, total: status.totalCount })}</strong></div>
          <div className="progress"><span style={{ width: `${status.readyCount / status.totalCount * 100}%` }} /></div>
          <ScanFace size={36} />
        </div>
        <div className="status-list">
          {status.checks.map((check) => <div key={check.code} className={check.ready ? '' : 'pending'}>
            <span className={`status-list__icon ${check.ready ? 'complete' : ''}`}>{check.ready ? <Check size={18} /> : <Clock3 size={18} />}</span>
            <span><strong>{t(checkKeys[check.code] ?? check.code)}</strong><small>{check.ready ? t('smart.completed') : t('smart.action')}</small></span>
            {check.code === 'AIRLINE_LINK' && !check.ready && linkableProvider && <button disabled={linkMutation.isPending} onClick={() => linkMutation.mutate()}>{t('smart.link')}</button>}
            {check.code === 'FACE_CONFIRMATION' && !check.ready && <button disabled={confirmMutation.isPending} onClick={() => confirmMutation.mutate()}>{t('smart.confirm')}</button>}
          </div>)}
        </div>
        <IntegrationNotice status={status.integrationStatus} provider={linkableProvider?.name} />
        <button className="button button--primary sticky-action" disabled={status.readyCount !== status.totalCount}><Link2 size={18} /> {t('smart.finish')}</button></>}
      </section>
    </AppShell>
  );
}
