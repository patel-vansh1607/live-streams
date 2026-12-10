import { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import Stream from './components/Stream/Stream';
import NotFound from './components/NotFound/NotFound';
import ComingSoon from './components/ComingSoon/ComingSoon';
import Main from './components/Main/Main';

const SITE_URL = 'https://vanshpatel.site';

const ROUTE_SEO = {
  '/': {
    title: 'Portfolio | Full-Stack Developer, UI/UX Designer & Media Creator',
    description:
      'Portfolio — web development, UI/UX design, video editing, photography, and live broadcast production.',
  },
  '/live/rambhaben-premchand-shah': {
    title: 'Rambhaben Premchand Shah · 100',
    description:
      'Celebrating the 100th birthday of Rambhaben Premchand Shah and remembering Kanti Premchand Shah on his 30th death anniversary on Sunday, 20 December 2026.',
  },
  '/live/rambhaben-premchand-shah/stream': {
    title: 'Live Stream Stage | Rambhaben Premchand Shah 100th & Kanti Shah 30th Remembrance',
    description:
      'Live broadcast countdown and waiting screen from The Encore Hotel, Nakuru, Kenya on Sunday, 20 December 2026 at 10:00 EAT.',
  },
};

const NOT_FOUND_SEO = {
  title: '404 — Page Not Found',
  description: 'This page does not exist.',
};

function setMetaByName(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setMetaByProperty(property, content) {
  let tag = document.querySelector(`meta[property="${property}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('property', property);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalUrl(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function TributeHtmlPage() {
  return (
    <iframe
      src="/tribute.html"
      title="Rambhaben Premchand Shah · 100"
      style={{
        width: '100%',
        minHeight: '100vh',
        height: '100%',
        border: '0',
        display: 'block',
      }}
    />
  );
}

function BroadcastLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath =
      pathname.endsWith('/') && pathname.length > 1
        ? pathname.slice(0, -1)
        : pathname;

    const seo = ROUTE_SEO[cleanPath] || NOT_FOUND_SEO;
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = seo.title;
    setMetaByName('description', seo.description);
    setMetaByProperty('og:title', seo.title);
    setMetaByProperty('og:description', seo.description);
    setMetaByProperty('og:url', canonicalUrl);
    setMetaByName('twitter:title', seo.title);
    setMetaByName('twitter:description', seo.description);
    setMetaByName('twitter:url', canonicalUrl);
    setCanonicalUrl(canonicalUrl);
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
          <Route path="/live/rambhaben-premchand-shah" element={<Main />} />
          <Route path="/live/rambhaben-premchand-shah/stream" element={<Stream />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}