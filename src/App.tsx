import { useState, useEffect, useCallback } from 'react';
import LandingPage from '../pages/landing';
import EnvelopePage from '../pages/envelope';
import InvitationPage from '../pages/invitation';
import AdminPage from '../pages/admin';
import HoopsPage from '../pages/hoops';

type Page = 'landing' | 'envelope' | 'invitation' | 'admin' | 'hoops';

function getInitialPage(): Page {
  const rawSearch = window.location.search.replace(/^\?/, '').toLowerCase();
  const pathname = window.location.pathname.toLowerCase();
  const firstSegment = rawSearch.split('&')[0];

  if (firstSegment === 'admin' || pathname === '/admin') {
    return 'admin';
  }
  if (firstSegment === 'hoops' || pathname === '/hoops') {
    return 'hoops';
  }
  if (firstSegment === 'invitation' || pathname === '/invitation') {
    return 'invitation';
  }
  if (firstSegment === 'envelope' || pathname === '/envelope') {
    return 'envelope';
  }
  return 'landing';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(getInitialPage);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleEnvelopeOpened = useCallback((nextUrl: string) => {
    // 1. Update URL silently without triggering navigation events
    try {
      window.history.replaceState({ page: 'invitation' }, '', nextUrl);
    } catch {
      // Ignore if sandboxed iframe blocks replaceState
    }
    // 2. Switch directly to InvitationPage
    window.scrollTo(0, 0);
    setCurrentPage('invitation');
  }, []);

  if (currentPage === 'admin') {
    return <AdminPage />;
  }

  if (currentPage === 'hoops') {
    return <HoopsPage />;
  }

  if (currentPage === 'invitation') {
    return <InvitationPage />;
  }

  if (currentPage === 'envelope') {
    return <EnvelopePage onComplete={handleEnvelopeOpened} />;
  }

  return <LandingPage />;
}