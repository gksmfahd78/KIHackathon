import { Database, FlaskConical, Link2Off } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { languageLocale } from '../i18n';
import type { IntegrationStatus } from '../types/api';

const labelKeys: Record<IntegrationStatus, string> = {
  PUBLIC_API: 'integration.public',
  PARTNERSHIP_REQUIRED: 'integration.partnership',
  CONTRACT_REQUIRED: 'integration.contract',
  MOCK_ONLY: 'integration.mock',
  NOT_CONFIRMED: 'integration.unconfirmed',
};

export function IntegrationNotice({ status, provider, observedAt }: {
  status: IntegrationStatus;
  provider?: string;
  observedAt?: string;
}) {
  const { t, i18n } = useTranslation();
  const Icon = status === 'MOCK_ONLY' ? FlaskConical : status === 'PUBLIC_API' ? Database : Link2Off;
  return (
    <div className={`integration-notice integration-notice--${status.toLowerCase()}`}>
      <Icon size={16} />
      <span><strong>{t(labelKeys[status])}</strong>{provider && <small>{provider}{observedAt ? ` · ${formatTime(observedAt, languageLocale(i18n.resolvedLanguage))}` : ''}</small>}</span>
    </div>
  );
}

function formatTime(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(value));
}
