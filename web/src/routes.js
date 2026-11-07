const routes = {
  '/': 'home',
  '/starift/app': 'starift',
  '/starift/updates': 'updates',
  '/starift/support': 'support',
  '/starift/privacy': 'privacy',
  '/support': 'support',
  '/privacy': 'privacy',
  '/waterlu': 'waterlu-app',
  '/waterlu/app': 'waterlu-app',
  '/waterlu/support': 'waterlu-support',
  '/waterlu/privacy': 'waterlu-privacy',
  '/waterlu/private': 'waterlu-privacy',
  '/waterlu/terms': 'waterlu-terms',
}

/** @param {string} pathname */
export function resolveRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return {
    page: routes[path] ?? 'home',
    productPrefix: path.startsWith('/starift/') ? '/starift' : path === '/waterlu' || path.startsWith('/waterlu/') ? '/waterlu' : '',
  }
}
