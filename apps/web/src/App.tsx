import { useEffect, Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAppStore } from './stores/appStore';
import { useWebSocket } from './hooks/useWebSocket';

// Lazy load components
const Navigation = lazy(() => import('./components/Navigation'));
const NebulaView = lazy(() => import('./components/NebulaView'));
const TerrainView = lazy(() => import('./components/terrain/TerrainView'));
const StrataView = lazy(() => import('./components/strata/SimpleStrataView'));
const BubbleView = lazy(() => import('./components/bubble/BubbleView'));
const CreateInfonModal = lazy(() => import('./components/CreateInfonModal'));
const Onboarding = lazy(() => import('./components/Onboarding'));

// Loading fallback - LCARS style
function LoadingScreen() {
  return (
    <div 
      className="fixed inset-0 flex items-center justify-center"
      style={{ background: '#000000' }}
    >
      <div className="text-center">
        <div className="w-64 h-4 bg-[#FF9900] rounded-full mb-4 animate-pulse" />
        <div className="w-48 h-4 bg-[#FFCC00] rounded-full mb-8 animate-pulse" />
        <p className="text-[#9999CC] text-sm tracking-[0.3em]">INITIALIZING SYSTEM...</p>
      </div>
    </div>
  );
}

function App() {
  const { currentUser, viewMode } = useAppStore();
  const { connect, disconnect } = useWebSocket();

  useEffect(() => {
    if (currentUser) {
      connect(currentUser.id);
    }
    return () => disconnect();
  }, [currentUser, connect, disconnect]);

  // 首次启动显示引导
  if (!currentUser) {
    return (
      <div style={{ minHeight: '100vh', background: '#000000' }}>
        <Suspense fallback={<LoadingScreen />}>
          <Onboarding />
        </Suspense>
        <Toaster position="top-center" />
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#000000' }}>
      <Suspense fallback={<LoadingScreen />}>
        <Navigation />
        
        <main style={{ marginLeft: '256px', padding: '16px' }}>
          <Routes>
            <Route path="/" element={
              viewMode === 'nebula' ? <NebulaView /> :
              viewMode === 'terrain' ? <TerrainView /> :
              viewMode === 'strata' ? <StrataView /> :
              viewMode === 'bubbles' ? <BubbleView /> :
              <NebulaView />
            } />
          </Routes>
        </main>

        <CreateInfonModal />
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#1a1a2e',
              color: '#FF9900',
              border: '2px solid #FF9900',
              borderRadius: '12px',
              fontWeight: 'bold',
              textTransform: 'uppercase',
            },
          }}
        />
      </Suspense>
    </div>
  );
}

export default App;
