import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { API_BASE, HAS_CONFIGURED_BACKEND, STATIC_DEMO_MODE } from '../api/api';

export type BackendStatus = 'checking' | 'online' | 'offline';

interface BackendStatusContextValue {
  status: BackendStatus;
  isChecking: boolean;
  isOnline: boolean;
  isGuestMode: boolean;
  lastCheckedAt: number | null;
  checkBackend: () => Promise<BackendStatus>;
}

const HEALTH_CHECK_TIMEOUT_MS = 4000;

const BackendStatusContext = createContext<BackendStatusContextValue | null>(null);

export const BackendStatusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [status, setStatus] = useState<BackendStatus>(() =>
    STATIC_DEMO_MODE ? 'offline' : 'checking'
  );
  const [lastCheckedAt, setLastCheckedAt] = useState<number | null>(() =>
    STATIC_DEMO_MODE ? Date.now() : null
  );

  const checkBackend = useCallback(async (): Promise<BackendStatus> => {
    if (STATIC_DEMO_MODE || !HAS_CONFIGURED_BACKEND) {
      setStatus('offline');
      setLastCheckedAt(Date.now());
      return 'offline';
    }

    setStatus('checking');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), HEALTH_CHECK_TIMEOUT_MS);

    try {
      const res = await fetch(`${API_BASE}/health`, {
        method: 'GET',
        signal: controller.signal,
      });

      // Treat 2xx-4xx as backend reachable (auth/validation errors don't mean backend is down);
      // only 5xx or network/timeout errors indicate the backend is unavailable.
      const nextStatus: BackendStatus = res.status >= 500 ? 'offline' : 'online';
      setStatus(nextStatus);
      setLastCheckedAt(Date.now());
      return nextStatus;
    } catch {
      setStatus('offline');
      setLastCheckedAt(Date.now());
      return 'offline';
    } finally {
      window.clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    if (!STATIC_DEMO_MODE) {
      void checkBackend();
    }
  }, [checkBackend]);

  return (
    <BackendStatusContext.Provider
      value={{
        status,
        isChecking: status === 'checking',
        isOnline: status === 'online',
        isGuestMode: status === 'offline',
        lastCheckedAt,
        checkBackend,
      }}
    >
      {children}
    </BackendStatusContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useBackendStatus = (): BackendStatusContextValue => {
  const ctx = useContext(BackendStatusContext);
  if (!ctx) throw new Error('useBackendStatus must be used inside <BackendStatusProvider>');
  return ctx;
};
