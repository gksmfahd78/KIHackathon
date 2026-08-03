import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useSessionStore } from './stores/session-store';
import { WelcomePage } from './pages/WelcomePage';
import { TravelerPage } from './pages/TravelerPage';
import { TripSetupPage } from './pages/TripSetupPage';
import { HomePage } from './pages/HomePage';
import { ExitEtaPage } from './pages/ExitEtaPage';
import { RoutePage } from './pages/RoutePage';
import { FlightPage } from './pages/FlightPage';
import { SmartPassPage } from './pages/SmartPassPage';
import { WalletPage } from './pages/WalletPage';
import { ProfilePage } from './pages/ProfilePage';
import { TripsPage } from './pages/TripsPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route element={<RequireSession />}>
        <Route path="/traveler" element={<TravelerPage />} />
        <Route path="/setup" element={<TripSetupPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/exit-eta" element={<ExitEtaPage />} />
        <Route path="/route" element={<RoutePage />} />
        <Route path="/flight" element={<FlightPage />} />
        <Route path="/smartpass" element={<SmartPassPage />} />
        <Route path="/wallet" element={<WalletPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/trips" element={<TripsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function RequireSession() {
  const accessToken = useSessionStore((state) => state.accessToken);
  return accessToken ? <Outlet /> : <Navigate to="/" replace />;
}
