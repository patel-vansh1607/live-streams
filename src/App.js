import { useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import LiveStream from '../src/components/LiveStream/LiveStream';
import Stream from '../src/components/Stream/Stream';
import NotFound from './NotFound/NotFound';
import ComingSoon from './components/ComingSoon/ComingSoon';

const ROUTE_SEO = {
  '/': {
    title: 'Vansh Patel | Full-Stack Developer, UI/UX Designer & Media Creator',
    description:
      'Official portfolio of Vansh Patel (vanshpatel.site) — web development, UI/UX design, video editing, photography, and live broadcast production.',
  },
  '/live/rambhaben-premchand-shah': {
    title: 'Rambhaben Premchand Shah 100th Birthday & Kanti Shah 30th Remembrance | Live Broadcast',
    description:
      'Celebrating the 100th birthday of Rambhaben Premchand Shah and remembering Kanti Premchand Shah on his 30th death anniversary on Sunday, 20th December 2026.',
  },
  '/live/rambhaben-premchand-shah/stream': {
    title: 'Live Stream Stage | Rambhaben Premchand Shah 100th & Kanti Shah 30th Remembrance',
    description:
      'Live broadcast countdown and waiting screen from The Shore Hotel, Nakuru, Kenya on Sunday, 20th December 2026 at 10:00 AM EAT.',
  },
};

const DEFAULT_SEO = ROUTE_SEO['/live/rambhaben-premchand-shah'];

function setMetaDescription(content) {
  let metaTag = document.querySelector('meta[name="description"]');
  if (!metaTag) {
    metaTag = document.createElement('meta');
    metaTag.setAttribute('name', 'description');
    document.head.appendChild(metaTag);
  }
  metaTag.setAttribute('content', content);
}

function BroadcastLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname.endsWith('/') && pathname.length > 1
      ? pathname.slice(0, -1)
      : pathname;
    const seo = ROUTE_SEO[cleanPath] || DEFAULT_SEO;

    document.title = seo.title;
    setMetaDescription(seo.description);
  }, [pathname]);

  return (
    <div className="App">
      <Outlet />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<BroadcastLayout />}>
          <Route path="/" element={<ComingSoon />} />
          <Route path="/live/rambhaben-premchand-shah" element={<LiveStream section="all" />} />
          <Route path="/live/rambhaben-premchand-shah/stream" element={<Stream />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}