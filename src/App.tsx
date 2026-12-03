import { Layout } from './components/Layout'
import FloatingContact from './components/FloatingContact'
import { PlatformProvider, usePlatform } from './context/PlatformContext'
import { AboutPage, AgencyPage, LegalPage, PartnersPage } from './pages/AboutAndAgencyPages'
import { RunwayApplicationPage, TalentApplicationPage } from './pages/ApplicationPages'
import { CategoriesPage, PalmaresPage } from './pages/CategoriesAndPalmaresPages'
import { GalleryPage } from './pages/GalleryPage'
import { HomePage } from './pages/HomePage'
import { ConferencesPage, ContactPage, NotFoundPage, TicketingPage, VotePage } from './pages/ParticipationPages'
import { SoutenirPage } from './pages/SoutenirPage'
import AccreditationConfirm from './pages/AccreditationConfirm'
import AccreditationPage from './pages/AccreditationPage'
import AccreditationStatus from './pages/AccreditationStatus'
import SolidarityDonsPage from './pages/SolidarityDonsPage'
import AdminApp from './pages/admin/AdminApp'
import { usePathname } from './lib/router'

function PublicSite() {
  const { currentPath, loading, error, data } = usePlatform()

  if (loading && !data) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#080808] text-[#FCFBF8]">
        <p className="text-sm">Chargement…</p>
      </div>
    )
  }

  if (error && !data) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#080808] px-6 text-center text-[#FCFBF8]">
        <p className="max-w-md text-base">{error}</p>
      </div>
    )
  }

  let page
  switch (currentPath) {
    case '/':
      page = <HomePage />
      break
    case '/a-propos':
      page = <AboutPage />
      break
    case '/categories':
      page = <CategoriesPage />
      break
    case '/palmares':
      page = <PalmaresPage />
      break
    case '/galerie':
      page = <GalleryPage />
      break
    case '/inscription-talents':
      page = <TalentApplicationPage />
      break
    case '/candidature-defile':
      page = <RunwayApplicationPage />
      break
    case '/conferences-panels':
      page = <ConferencesPage />
      break
    case '/billetterie':
      page = <TicketingPage />
      break
    case '/vote':
      page = <VotePage />
      break
    case '/agence':
      page = <AgencyPage />
      break
    case '/partenaires':
      page = <PartnersPage />
      break
    case '/contact':
      page = <ContactPage />
      break
    case '/soutenir':
      page = <SoutenirPage />
      break
    case '/mentions-legales':
      page = <LegalPage type="legal" />
      break
    case '/politique-confidentialite':
      page = <LegalPage type="privacy" />
      break
    case '/conditions-generales':
      page = <LegalPage type="terms" />
      break
    default:
      page = <NotFoundPage />
  }

  return (
    <>
      <Layout>{page}</Layout>
      <FloatingContact />
    </>
  )
}

export default function App() {
  const path = usePathname()
  if (path.startsWith('/admin')) return <AdminApp />
  if (path.startsWith('/accreditation/confirmation')) return <AccreditationConfirm />
  if (path.startsWith('/accreditation/statut')) return <AccreditationStatus />
  if (path.startsWith('/accreditation')) return <AccreditationPage />
  if (path === '/dons' || path === '/dons/') return <SolidarityDonsPage />
  return (
    <PlatformProvider>
      <PublicSite />
    </PlatformProvider>
  )
}
