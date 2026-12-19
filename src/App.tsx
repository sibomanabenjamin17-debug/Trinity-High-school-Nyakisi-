import { useCallback, useEffect, useState } from 'react';
import type { PageId } from './data/schoolData';
import { parseRoute } from './utils/schoolUtils';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    parseRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageId, scrollToId?: string) => {
    setActivePage(page);
    const nextHash = `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (scrollToId) {
      window.setTimeout(() => {
        const target = document.getElementById(scrollToId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1C1917]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#5C0F1E] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>

      <SiteHeader activePage={activePage} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && <HomePage onNavigate={navigate} />}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'academics' && <AcademicsPage onNavigate={navigate} />}
        {activePage === 'admissions' && <AdmissionsPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
