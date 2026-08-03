import { ChevronRight, CreditCard, LogOut } from 'lucide-react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { queryKeys } from '../api/query-keys';
import { wayoApi } from '../api/wayo-api';
import { AppShell } from '../components/AppShell';
import { PageHeader } from '../components/PageHeader';
import { useSessionStore } from '../stores/session-store';

const menu = [
  { labelKey: 'profile.payments', icon: CreditCard, path: '/wallet' },
];

export function ProfilePage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const profileQuery = useQuery({ queryKey: queryKeys.me, queryFn: wayoApi.getMe });
  const tripsQuery = useQuery({ queryKey: queryKeys.trips, queryFn: wayoApi.getTrips });
  const clear = useSessionStore((state) => state.clear);
  const refreshToken = useSessionStore((state) => state.refreshToken);
  const profile = profileQuery.data;
  const logout = async () => {
    try { await wayoApi.logout(refreshToken); } finally {
      clear();
      queryClient.clear();
      navigate('/');
    }
  };
  const displayName = !profile || profile.email.startsWith('guest-') ? t('common.traveler') : profile.displayName;
  return (
    <AppShell nav>
      <section className="page-padding page-stack profile-page">
        <PageHeader title={t('profile.title')} back={false} />
        <div className="profile-summary">
          <div className="avatar">{initials(displayName)}</div>
          <div><strong>{displayName}</strong><span>{profile ? `${t(userTypeKey(profile.userType))} · ${profile.preferredLanguage.toUpperCase()}` : t('profile.loading')}</span></div>
        </div>
        <div className="profile-stats"><div><strong>{tripsQuery.data?.length ?? 0}</strong><span>{t('common.trips')}</span></div><div><strong>—</strong><span>{t('common.points')}</span></div><div><strong>—</strong><span>{t('common.coupons')}</span></div></div>
        <div className="menu-list">
          {menu.map(({ labelKey, icon: Icon, path }) => (
            <button key={labelKey} onClick={() => navigate(path)}><span><Icon size={18} />{t(labelKey)}</span><ChevronRight size={17} /></button>
          ))}
        </div>
        <button className="logout-button" onClick={() => void logout()}><LogOut size={17} /> {t('profile.logout')}</button>
      </section>
    </AppShell>
  );
}

function initials(name = '') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'T';
}

function userTypeKey(value: string) {
  return ({ KOREAN_DOMESTIC: 'profile.domestic', KOREAN_OUTBOUND: 'profile.outbound', FOREIGN_INBOUND: 'profile.inbound', FOREIGN_RESIDENT: 'profile.resident' } as Record<string, string>)[value] ?? 'common.traveler';
}
