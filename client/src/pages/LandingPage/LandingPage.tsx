import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { API_BASE } from '../../api/api';
import { useBackendStatus } from '../../context/BackendStatusContext';
import SyntraHero from '../../components/SyntraHero/SyntraHero';
import KilnWordmarkFooter from '../../components/KilnWordmarkFooter/KilnWordmarkFooter';

export default function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { isGuestMode } = useBackendStatus();
  const navigate = useNavigate();

  const handleOpenDashboard = useCallback(() => {
    if (isGuestMode || isAuthenticated) {
      navigate('/monitor');
    } else {
      sessionStorage.setItem('postAuthRedirect', '/monitor');
      window.location.href = `${API_BASE}/api/auth/github`;
    }
  }, [isGuestMode, isAuthenticated, navigate]);

  const handleGetStarted = useCallback(() => {
    if (isGuestMode || isAuthenticated) {
      navigate('/init');
    } else {
      sessionStorage.setItem('postAuthRedirect', '/init');
      window.location.href = `${API_BASE}/api/auth/github`;
    }
  }, [isGuestMode, isAuthenticated, navigate]);

  const handleNavigateRoute = useCallback(
    (path: string) => {
      navigate(path);
    },
    [navigate]
  );

  return (
    <>
      <SyntraHero
        onOpenDashboard={handleOpenDashboard}
        onGetStarted={handleGetStarted}
        onNavigateRoute={handleNavigateRoute}
        isLoading={isLoading}
      />
      <KilnWordmarkFooter onOpenDashboard={handleOpenDashboard} />
    </>
  );
}
