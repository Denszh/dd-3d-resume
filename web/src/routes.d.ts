export type AppPage = 'home' | 'starift' | 'updates' | 'support' | 'privacy'
  | 'waterlu-app' | 'waterlu-support' | 'waterlu-privacy' | 'waterlu-terms'

export function resolveRoute(pathname: string): {
  page: AppPage
  productPrefix: '/starift' | '/waterlu' | ''
}
