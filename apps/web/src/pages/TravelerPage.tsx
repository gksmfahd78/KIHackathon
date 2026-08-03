import { BriefcaseBusiness, Check, Globe2, Home, Plane } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useTripDraftStore } from '../stores/trip-draft-store';
import type { UserType } from '../types/api';

const travelerTypes: { id: UserType; titleKey: string; descriptionKey: string; icon: typeof Globe2 }[] = [
  { id: 'KOREAN_DOMESTIC', titleKey: 'traveler.domestic', descriptionKey: 'traveler.domesticDesc', icon: BriefcaseBusiness },
  { id: 'KOREAN_OUTBOUND', titleKey: 'traveler.outbound', descriptionKey: 'traveler.outboundDesc', icon: Plane },
  { id: 'FOREIGN_INBOUND', titleKey: 'traveler.inbound', descriptionKey: 'traveler.inboundDesc', icon: Globe2 },
  { id: 'FOREIGN_RESIDENT', titleKey: 'traveler.resident', descriptionKey: 'traveler.residentDesc', icon: Home },
];

export function TravelerPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const userType = useTripDraftStore((state) => state.userType);
  const update = useTripDraftStore((state) => state.update);
  const mutation = useMutation({
    mutationFn: () => wayoApi.updateUser({ userType }),
    onSuccess: (profile) => {
      queryClient.setQueryData(queryKeys.me, profile);
      navigate('/setup');
    },
  });

  return (
    <AppShell>
      <section className="page-padding page-stack">
        <PageHeader title={t('traveler.title')} subtitle={t('traveler.subtitle')} />
        <div className="selection-list">
          {travelerTypes.map(({ id, titleKey, descriptionKey, icon: Icon }) => {
            const selected = userType === id;
            return (
              <button
                key={id}
                className={`selection-card ${selected ? 'selected' : ''}`}
                onClick={() => update({ userType: id })}
              >
                <span className="selection-card__icon"><Icon size={21} /></span>
                <span className="selection-card__copy"><strong>{t(titleKey)}</strong><small>{t(descriptionKey)}</small></span>
                {selected && <span className="selection-card__check"><Check size={14} strokeWidth={3} /></span>}
              </button>
            );
          })}
        </div>
        {mutation.isError && <p className="form-error">{t('traveler.saveError')}</p>}
        <button className="button button--primary sticky-action" disabled={mutation.isPending} onClick={() => mutation.mutate()}>
          {mutation.isPending ? t('traveler.saving') : t('traveler.continue')}
        </button>
      </section>
    </AppShell>
  );
}
