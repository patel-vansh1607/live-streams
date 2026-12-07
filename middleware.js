const SITE_ORIGIN = 'https://www.vanshpatel.site';
const DEFAULT_IMAGE = `${SITE_ORIGIN}/og-preview.jpg`;

const ROUTE_META = {
  '/live/rambhaben-premchand-shah': {
    title: 'Rambhaben Premchand Shah 100th Birthday & Kanti Shah 30th Remembrance',
    description:
      'Celebrating Rambhaben Premchand Shah’s 100th birthday and Kanti Premchand Shah’s 30th remembrance on Sunday, Dec 20, 2026 at 10:00 AM EAT at The Shore Hotel, Nakuru.',
    image: DEFAULT_IMAGE,
  },
  '/live/rambhaben-premchand-shah/stream': {
    title: 'Live Stream | Rambhaben Premchand Shah 100th & Kanti Shah 30th Remembrance',
    description:
      'Watch the live broadcast from The Shore Hotel, Nakuru, Kenya on Sunday, Dec 20, 2026 at 10:00 AM EAT.',
    image: DEFAULT_IMAGE,
  },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function upsertMetaByName(html, name, content) {
  const escaped = escapeHtml(content);
  const regex = new RegExp(`<meta\\s+[^>]*name=["']${name}["'][^>]*\\/?>`, 'i');
  const tag = `<meta name="${name}" content="${escaped}" />`;

  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function upsertMetaByProperty(html, property, content) {
  const escaped = escapeHtml(content);
  const regex = new RegExp(`<meta\\s+[^>]*property=["']${property}["'][^>]*\\/?>`, 'i');
  const tag = `<meta property="${property}" content="${escaped}" />`;

  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

function upsertCanonical(html, href) {
  const escaped = escapeHtml(href);
  const regex = /<link\s+[^>]*rel=["']canonical["'][^>]*\/?>/i;
  const tag = `<link rel="canonical" href="${escaped}" />`;

  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace(/<\/head>/i, `  ${tag}\n</head>`);
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const cleanPath =
    url.pathname.endsWith('/') && url.pathname.length > 1
      ? url.pathname.slice(0, -1)
      : url.pathname;

  const meta = ROUTE_META[cleanPath];
  if (!meta) {
    return;
  }

  const indexResponse = await fetch(new URL('/index.html', request.url));
  if (!indexResponse.ok) {
    return;
  }

  let html = await indexResponse.text();
  const canonicalUrl = `${SITE_ORIGIN}${cleanPath}`;

  html = /<title>.*?<\/title>/is.test(html)
    ? html.replace(/<title>.*?<\/title>/is, `<title>${escapeHtml(meta.title)}</title>`)
    : html.replace(/<\/head>/i, `  <title>${escapeHtml(meta.title)}</title>\n</head>`);

  html = upsertMetaByName(html, 'description', meta.description);
  html = upsertMetaByProperty(html, 'og:title', meta.title);
  html = upsertMetaByProperty(html, 'og:description', meta.description);
  html = upsertMetaByProperty(html, 'og:url', canonicalUrl);
  html = upsertMetaByProperty(html, 'og:image', meta.image);
  html = upsertMetaByName(html, 'twitter:title', meta.title);
  html = upsertMetaByName(html, 'twitter:description', meta.description);
  html = upsertMetaByName(html, 'twitter:url', canonicalUrl);
  html = upsertMetaByName(html, 'twitter:image', meta.image);
  html = upsertCanonical(html, canonicalUrl);

  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  });
}

export const config = {
  matcher: ['/live/:path*'],
};