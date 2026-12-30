import { Suspense, lazy } from 'react';
import { useHashRoute } from './hooks/useHashRoute';
import { MainExperiencePage } from './pages/MainExperiencePage';

const ArchiveVaultPage = lazy(() => import('./pages/ArchiveVaultPage'));
const PrintBookPage = lazy(() => import('./pages/PrintBookPage'));

const RouteFallback = () => (
  <div className="min-h-screen bg-[#F4F1EA] text-[#1A1918] flex items-center justify-center p-8">
    <p className="meta-label text-xs tracking-widest">
      ĐANG MỞ HỒ SƠ LƯU TRỮ...
    </p>
  </div>
);

export function App() {
  const { route } = useHashRoute();

  if (route === '/vault') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <ArchiveVaultPage />
      </Suspense>
    );
  }

  if (route === '/print-book') {
    return (
      <Suspense fallback={<RouteFallback />}>
        <PrintBookPage />
      </Suspense>
    );
  }

  return <MainExperiencePage />;
}

export default App;
