import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { BottomNavigation } from './components/BottomNavigation';
import { HomeScreen } from './pages/HomeScreen';
import { CartScreen } from './pages/CartScreen';
import { ProfileScreen } from './pages/ProfileScreen';
import { DetailScreen } from './pages/DetailScreen';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const [detailFood, setDetailFood] = useState(null);

  const handleNavigate = (screen, data) => {
    if (screen === 'detail') setDetailFood(data);
  };

  const handleBack = () => setDetailFood(null);

  const handleTabChange = (tab) => {
    setDetailFood(null);
    setActiveTab(tab);
  };

  const renderScreen = () => {
    if (detailFood) return <DetailScreen food={detailFood} onBack={handleBack} />;
    switch (activeTab) {
      case 'home': return <HomeScreen onNavigate={handleNavigate} />;
      case 'cart': return <CartScreen />;
      case 'profile': return <ProfileScreen />;
      default: return <HomeScreen onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface flex justify-center">
      {/* Mobile frame */}
      <div className="relative w-full max-w-sm bg-surface overflow-y-auto min-h-screen">
        {renderScreen()}
        {!detailFood && <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />}
        {detailFood && (
          <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white/90 backdrop-blur-md border-t border-secondary-container z-50 py-3 px-5">
            <button
              onClick={handleBack}
              className="w-full border border-primary text-primary font-bold py-3 rounded-full text-sm"
            >
              ← Back to Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
