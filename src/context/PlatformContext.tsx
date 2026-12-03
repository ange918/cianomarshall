import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import type { PublicBootstrapData } from '../types/platform'
import { navigate as go } from '../lib/router'

interface PlatformContextValue {
  data: PublicBootstrapData | null
  loading: boolean
  error: string | null
  selectedEditionId: number | null
  setSelectedEditionId: (id: number | null) => void
  refreshData: (editionId?: number | null) => Promise<void>
  currentPath: string
  navigate: (path: string) => void
}

const PlatformContext = createContext<PlatformContextValue | null>(null)

const LEGACY_REDIRECTS: Record<string, string> = {
  '/about': '/a-propos',
  '/awards': '/palmares',
  '/gallery': '/galerie',
  '/tickets': '/billetterie',
  '/partners': '/partenaires',
  '/agency': '/agence',
  '/conferences': '/conferences-panels',
}

const HASH_ROUTES: Record<string, string> = {
  accueil: '/',
  soutenir: '/soutenir',
  montants: '/soutenir',
  evenement: '/a-propos',
  thematique: '/a-propos',
  impact: '/a-propos',
  parcours: '/a-propos',
}

function normalizePath(rawPath: string) {
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/'
  return LEGACY_REDIRECTS[clean] || clean
}

export function PlatformProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PublicBootstrapData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedEditionId, setSelectedEditionId] = useState<number | null>(null)
  const [currentPath, setCurrentPath] = useState<string>(() => normalizePath(window.location.pathname))

  const navigate = useCallback((rawPath: string) => {
    const target = normalizePath(rawPath)
    go(target)
    setCurrentPath(target)
  }, [])

  useEffect(() => {
    const onPopState = () => setCurrentPath(normalizePath(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && HASH_ROUTES[hash] && window.location.pathname === '/') navigate(HASH_ROUTES[hash])
  }, [navigate])

  const refreshData = useCallback(
    async (editionOverride?: number | null) => {
      setLoading(true)
      setError(null)
      try {
        const targetId = editionOverride !== undefined ? editionOverride : selectedEditionId
        const url = targetId ? `/api/public/bootstrap?editionId=${encodeURIComponent(targetId)}` : '/api/public/bootstrap'
        const res = await fetch(url)
        if (!res.ok) throw new Error('Impossible de charger les données de la plateforme.')
        const json: PublicBootstrapData = await res.json()
        setData(json)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erreur réseau.')
      } finally {
        setLoading(false)
      }
    },
    [selectedEditionId],
  )

  useEffect(() => {
    void refreshData(selectedEditionId)
  }, [selectedEditionId, refreshData])

  return (
    <PlatformContext.Provider
      value={{
        data,
        loading,
        error,
        selectedEditionId,
        setSelectedEditionId,
        refreshData,
        currentPath,
        navigate,
      }}
    >
      {children}
    </PlatformContext.Provider>
  )
}

export function usePlatform() {
  const ctx = useContext(PlatformContext)
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider')
  return ctx
}
