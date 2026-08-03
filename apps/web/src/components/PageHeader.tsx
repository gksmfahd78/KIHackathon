import { ArrowLeft, Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  back?: boolean;
  notification?: boolean;
}

export function PageHeader({ title, subtitle, back = true, notification = false }: PageHeaderProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <header className="page-header">
      <div className="page-header__row">
        {back ? (
          <button className="icon-button" onClick={() => navigate(-1)} aria-label={t('common.back')}>
            <ArrowLeft size={20} />
          </button>
        ) : <span />}
        {notification && (
          <button className="icon-button" aria-label={t('common.notifications')}>
            <Bell size={19} />
            <span className="notification-dot" />
          </button>
        )}
      </div>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
