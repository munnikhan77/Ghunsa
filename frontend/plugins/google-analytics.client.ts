import { defineNuxtPlugin, useHead, useRuntimeConfig, useRouter } from '#app'

type GtagFunction = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag: GtagFunction
  }
}

interface SettingItem {
  key: string
  value: string | null
}

interface SiteApi {
  get: (url: string) => Promise<{ data: { data?: SettingItem[] } }>
  post: (url: string, body: Record<string, string | null>) => Promise<unknown>
}

const VISITOR_KEY = 'gf_visitor_id'

function isMeasurementId(value: string): boolean {
  return /^G-[A-Z0-9]+$/i.test(value)
}

function getVisitorId(): string {
  const existing = window.localStorage.getItem(VISITOR_KEY)
  if (existing) return existing

  const created = window.crypto.randomUUID()
  window.localStorage.setItem(VISITOR_KEY, created)
  return created
}

function loadGoogleAnalytics(measurementId: string) {
  if (!import.meta.client || !isMeasurementId(measurementId)) {
    return
  }

  useHead({
    script: [
      {
        key: 'ga-gtag',
        src: `https://www.googletagmanager.com/gtag/js?id=${measurementId}`,
        async: true,
      },
      {
        key: 'ga-config',
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          window.gtag = function gtag(){window.dataLayer.push(arguments);}
          window.gtag('js', new Date());
          window.gtag('config', '${measurementId}');
        `,
      },
    ],
  })
}

function recordVisit(api: SiteApi, path: string) {
  void api
    .post('/site/visitors', {
      path,
      title: document.title || path,
      referrer: document.referrer || null,
      visitor_id: getVisitorId(),
    })
    .catch(() => undefined)
}

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig()
  const router = useRouter()
  const api = nuxtApp.$api as SiteApi

  const envId = String(config.public.GA_MEASUREMENT_ID || '').trim()
  loadGoogleAnalytics(envId)

  void api
    .get('/site/settings/analytics')
    .then((response) => {
      const fromSettings = response.data.data
        ?.find((item) => item.key === 'ga_measurement_id')
        ?.value
        ?.trim()
      if (fromSettings && fromSettings !== envId) {
        loadGoogleAnalytics(fromSettings)
      }
    })
    .catch((err) => {
      console.error('Failed to load Google Analytics settings:', err)
    })

  router.afterEach((to) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: to.fullPath,
      })
    }

    recordVisit(api, to.fullPath)
  })
})
