import { MapPin, Minus, Plus } from 'lucide-react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useTripDraftStore, type TripDraft, type TripPurpose } from '../stores/trip-draft-store';

const purposes: TripPurpose[] = ['Tourism', 'Business', 'Family visit'];
const purposeKeys: Record<TripPurpose, string> = { Tourism: 'setup.tourism', Business: 'setup.business', 'Family visit': 'setup.family' };
const tripSchema = z.object({
  userType: z.enum(['KOREAN_DOMESTIC', 'KOREAN_OUTBOUND', 'FOREIGN_INBOUND', 'FOREIGN_RESIDENT']),
  destinationCity: z.string().trim().min(2),
  destinationCountry: z.string().trim().min(2),
  purpose: z.enum(['Tourism', 'Business', 'Family visit']),
  participantCount: z.number().int().min(1).max(20),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
}).refine((value) => value.endDate > value.startDate, { message: 'Departure must be after arrival', path: ['endDate'] });

export function TripSetupPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const draft = useTripDraftStore();
  const { register, handleSubmit, setValue, watch, formState: { errors, isValid } } = useForm<TripDraft>({
    resolver: zodResolver(tripSchema),
    defaultValues: draft,
    mode: 'onChange',
  });
  const values = watch();
  const mutation = useMutation({
    mutationFn: wayoApi.createTrip,
    onSuccess: (trip) => {
      queryClient.setQueryData(queryKeys.trip(trip.id), trip);
      void queryClient.invalidateQueries({ queryKey: queryKeys.trips });
      draft.reset();
      navigate('/home');
    },
  });

  return (
    <AppShell>
      <section className="page-padding page-stack">
        <PageHeader title={t('setup.title')} subtitle={t('setup.subtitle')} />

        <div className="form-group">
          <label>{t('setup.destination')}</label>
          <div className="destination-fields">
            <label><span>{t('setup.city')}</span><div><MapPin size={16} /><input {...register('destinationCity', { onChange: (event) => draft.update({ destinationCity: event.target.value }) })} placeholder={t('setup.cityPlaceholder')} /></div></label>
            <label><span>{t('setup.country')}</span><input {...register('destinationCountry', { onChange: (event) => draft.update({ destinationCountry: event.target.value }) })} placeholder={t('setup.countryPlaceholder')} /></label>
          </div>
        </div>

        <div className="form-group">
          <label>{t('setup.dates')}</label>
          <div className="date-grid">
            <label className="date-field"><span>{t('setup.arrive')}</span><input type="date" {...register('startDate', { onChange: (event) => draft.update({ startDate: event.target.value }) })} /></label>
            <label className="date-field"><span>{t('setup.depart')}</span><input type="date" min={values.startDate || undefined} {...register('endDate', { onChange: (event) => draft.update({ endDate: event.target.value }) })} /></label>
          </div>
        </div>

        <div className="form-group">
          <label>{t('setup.purpose')}</label>
          <div className="chip-group">
            {purposes.map((purpose) => (
              <button key={purpose} className={values.purpose === purpose ? 'active' : ''} onClick={() => {
                setValue('purpose', purpose, { shouldValidate: true, shouldDirty: true });
                draft.update({ purpose });
              }}>{t(purposeKeys[purpose])}</button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>{t('setup.travelers')}</label>
          <div className="stepper-row">
            <span>{t('setup.groupSize')}</span>
            <div className="stepper">
              <button onClick={() => {
                const participantCount = Math.max(1, values.participantCount - 1);
                setValue('participantCount', participantCount, { shouldValidate: true, shouldDirty: true });
                draft.update({ participantCount });
              }} aria-label={t('setup.remove')}><Minus size={16} /></button>
              <strong>{values.participantCount}</strong>
              <button className="stepper__add" onClick={() => {
                const participantCount = Math.min(20, values.participantCount + 1);
                setValue('participantCount', participantCount, { shouldValidate: true, shouldDirty: true });
                draft.update({ participantCount });
              }} aria-label={t('setup.add')}><Plus size={16} /></button>
            </div>
          </div>
        </div>

        {(errors.destinationCity || errors.destinationCountry || errors.startDate || errors.endDate) && <p className="form-error">{t('setup.invalid')}</p>}
        {mutation.isError && <p className="form-error">{t('setup.createError')}</p>}
        <button className="button button--primary sticky-action" disabled={!isValid || mutation.isPending} onClick={handleSubmit((value) => mutation.mutate(value))}>
          {mutation.isPending ? t('setup.creating') : t('setup.create')}
        </button>
      </section>
    </AppShell>
  );
}
