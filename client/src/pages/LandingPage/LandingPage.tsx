import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { API_BASE, DEMO_MODE } from '../../api/api';
import SyntraHero from '../../components/SyntraHero/SyntraHero';
import KilnWordmarkFooter from '../../components/KilnWordmarkFooter/KilnWordmarkFooter';

export default function LandingPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleOpenDashboard = useCallback(() => {
    if (DEMO_MODE || isAuthenticated) {
      navigate('/monitor');
    } else {
      sessionStorage.setItem('postAuthRedirect', '/monitor');
      window.location.href = `${API_BASE}/api/auth/github`;
    }
  }, [isAuthenticated, navigate]);

  const handleGetStarted = useCallback(() => {
    if (DEMO_MODE || isAuthenticated) {
      navigate('/init');
    } else {
      sessionStorage.setItem('postAuthRedirect', '/init');
      window.location.href = `${API_BASE}/api/auth/github`;
    }
  }, [isAuthenticated, navigate]);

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
