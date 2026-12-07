import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ListingsPage } from './pages/ListingsPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { SavedPage } from './pages/SavedPage';
import { ContactPage } from './pages/ContactPage';
import { useFavorites } from './hooks/useFavorites';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const {
    favoriteIds,
    favoriteCount,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  } = useFavorites();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
      <ScrollToTop />
      <Navbar favoriteCount={favoriteCount} />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/listings"
            element={
              <ListingsPage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/property/:id"
            element={
              <PropertyDetailPage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/saved"
            element={
              <SavedPage
                favoriteIds={favoriteIds}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onClearFavorites={clearFavorites}
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="*"
            element={
              <HomePage
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}
