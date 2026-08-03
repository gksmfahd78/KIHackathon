import { CalendarDays, Home, UserRound, WalletCards } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

const items = [
  { to: '/home', labelKey: 'nav.home', icon: Home },
  { to: '/trips', labelKey: 'nav.trips', icon: CalendarDays },
  { to: '/wallet', labelKey: 'nav.wallet', icon: WalletCards },
  { to: '/profile', labelKey: 'nav.profile', icon: UserRound },
];

export function BottomNav() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="bottom-nav" aria-label={t('nav.label')}>
      {items.map(({ to, labelKey, icon: Icon }) => (
        <button key={to} onClick={() => navigate(to)} className={`bottom-nav__item ${pathname === to ? 'active' : ''}`}>
          <Icon size={20} strokeWidth={1.9} />
          <span>{t(labelKey)}</span>
        </button>
      ))}
    </nav>
  );
}
