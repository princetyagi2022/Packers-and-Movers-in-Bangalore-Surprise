import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { BangalorePage } from './pages/BangalorePage';
import { DelhiPage } from './pages/DelhiPage';
import { MumbaiPage } from './pages/MumbaiPage';
import { AdvertisePage } from './pages/AdvertisePage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/packers-and-movers-bangalore" element={<BangalorePage />} />
        <Route path="/packers-movers-delhi" element={<DelhiPage />} />
        <Route path="/packers-movers-mumbai" element={<MumbaiPage />} />
        <Route path="/advertise-with-us" element={<AdvertisePage />} />
        <Route path="/contact-us" element={<ContactPage />} />

        {/* Legacy .php URL redirects for SEO continuity */}
        <Route path="/index.php" element={<Navigate to="/" replace />} />
        <Route
          path="/packers-and-movers-bangalore.php"
          element={<Navigate to="/packers-and-movers-bangalore" replace />}
        />
        <Route
          path="/Best-Packers-Movers.php"
          element={<Navigate to="/packers-movers-delhi" replace />}
        />
        <Route
          path="/packers-movers.php"
          element={<Navigate to="/packers-movers-mumbai" replace />}
        />
        <Route
          path="/advertise-with-us.php"
          element={<Navigate to="/advertise-with-us" replace />}
        />
        <Route path="/contactus.php" element={<Navigate to="/contact-us" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
