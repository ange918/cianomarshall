import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT } from '../data/content';
import { usePlatform } from '../context/PlatformContext';
import { springUi } from './EditorialUI';

const PRIMARY_NAV = [
  { label: 'L’Événement', path: '/a-propos' },
  { label: 'Catégories', path: '/categories' },
  { label: 'Palmarès', path: '/palmares' },
  { label: 'Galerie', path: '/galerie' },
  { label: 'Contact', path: '/contact' },
];

const PARTICIPATION_LINKS = [
  { label: 'Inscription des talents', path: '/inscription-talents', desc: 'Déposer une candidature officielle' },
  { label: 'Candidature défilé', path: '/candidature-defile', desc: 'Créateurs & maisons de couture' },
  { label: 'Conférences & panels', path: '/conferences-panels', desc: 'Rencontres professionnelles' },
  { label: 'Billetterie & Pass', path: '/billetterie', desc: 'Réserver votre accès officiel' },
  { label: 'Vote du public', path: '/vote', desc: 'Soutenir les nominés de l’édition' },
  { label: 'Soutenir l’édition', path: '/soutenir', desc: 'Don FeexPay, mécénat et partenariat' },
  { label: 'Accréditation médias', path: '/accreditation', desc: 'Demande de badge presse' },
  { label: 'Solidarité', path: '/dons', desc: 'Soutien aux enfants sourds et muets' },
  { label: 'L’Agence Royal Fashion Event', path: '/agence', desc: 'Direction & production' },
  { label: 'Partenaires & Sponsors', path: '/partenaires', desc: 'Soutiens officiels' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { currentPath, navigate, data } = usePlatform();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const settings = data?.settings;
  const activeEdition = data?.activeEdition;

  const handleNav = (path: string) => {
    setDrawerOpen(false);
    navigate(path);
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      openRef.current?.focus();
    };
  }, [drawerOpen]);

  const linkClass = (path: string) =>
    `cursor-pointer text-base whitespace-nowrap ${
      currentPath === path ? 'text-[#73572A]' : 'text-[#26231F] hover:text-[#8E6B32]'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-[#080808] text-[#FCFBF8]">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-[#C6A15B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080808]"
      >
        Aller au contenu
      </a>

      <header className="fixed inset-x-0 top-0 z-50 rounded-b-3xl bg-[#FCFBF8]/92 shadow-[0_1px_0_rgba(8,8,8,0.08)] backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4 sm:h-20">
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex min-w-0 cursor-pointer items-center gap-2 text-left text-[#080808]"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#080808] font-display text-sm font-semibold text-[#E2C27A]">
              A
            </span>
            <span className="font-display truncate text-sm font-semibold tracking-[-0.03em] sm:text-base">
              Africa Fashion Awards
            </span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigation principale">
            {PRIMARY_NAV.map((item) => (
              <button key={item.path} type="button" onClick={() => handleNav(item.path)} className={linkClass(item.path)}>
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="cursor-pointer text-base whitespace-nowrap text-[#26231F] hover:text-[#8E6B32]"
              aria-expanded={drawerOpen}
              aria-controls="site-menu"
            >
              Participer
            </button>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => handleNav('/vote')}
              className="hidden h-12 cursor-pointer items-center gap-2 rounded-full bg-[#C6A15B] px-6 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A] sm:inline-flex"
            >
              <span>Voter</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              ref={openRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu de navigation"
              aria-expanded={drawerOpen}
              aria-controls="site-menu"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#080808]/15 text-[#080808] hover:border-[#C6A15B] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation principale"
            className="fixed inset-0 z-[60] overflow-y-auto bg-[#FCFBF8] text-[#080808]"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
            transition={reduce ? { duration: 0 } : springUi}
          >
            <motion.div
              className="wrap flex min-h-screen flex-col py-6"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduce ? { duration: 0 } : { ...springUi, delay: 0.04 }}
            >
              <div className="flex items-center justify-between border-b border-[#080808]/10 pb-6">
                <span className="font-display text-base font-semibold tracking-[-0.03em]">
                  Africa Fashion Awards
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Fermer le menu"
                  className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#080808]/15 hover:border-[#C6A15B]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-12 py-12 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="mb-6 text-sm font-medium tracking-[0.14em] uppercase text-[#73572A]">
                    Découvrir la plateforme
                  </p>
                  <div className="flex flex-col gap-3">
                    {[{ label: 'Accueil', path: '/' }, ...PRIMARY_NAV].map((item, index) => (
                      <motion.button
                        key={item.path}
                        type="button"
                        onClick={() => handleNav(item.path)}
                        initial={reduce ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={reduce ? { duration: 0 } : { duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                        className={`font-display cursor-pointer text-left text-3xl leading-none font-semibold tracking-[-0.04em] sm:text-5xl ${
                          currentPath === item.path ? 'text-[#8E6B32]' : 'text-[#080808] hover:text-[#73572A]'
                        }`}
                      >
                        {item.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="mb-6 text-sm font-medium tracking-[0.14em] uppercase text-[#73572A]">
                    Participer & Services Officiels
                  </p>
                  <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                    {PARTICIPATION_LINKS.map((item) => (
                      <button
                        key={item.path}
                        type="button"
                        onClick={() => handleNav(item.path)}
                        className="group cursor-pointer text-left"
                      >
                        <span className="flex items-center gap-2 font-display text-lg font-semibold tracking-[-0.03em]">
                          {item.label}
                          <ArrowUpRight
                            className="h-4 w-4 text-[#8E6B32] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-1 block text-sm text-[#4A463F]">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#080808]/10 pt-6 text-sm text-[#4A463F]">
                <span>
                  {activeEdition ? `${activeEdition.name} · ${activeEdition.location}` : 'Africa Fashion Awards'}
                </span>
                <button
                  type="button"
                  onClick={() => handleNav('/admin')}
                  className="cursor-pointer text-[#73572A] hover:text-[#080808]"
                >
                  Espace Administration
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="contenu" className="flex-1">
        {children}
      </main>

      <footer className="site-footer overflow-hidden bg-[#F5F2EA] text-[#26231F]">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-display text-2xl font-semibold tracking-[-0.04em]">Africa Fashion Awards</p>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#4A463F]">
                {settings?.tagline ||
                  'Plateforme internationale dédiée à la valorisation, la promotion et la reconnaissance des acteurs de la mode africaine.'}
              </p>
              <div className="mt-6 space-y-2 text-sm text-[#4A463F]">
                <p>{settings?.contactAddress}</p>
                <p>
                  {settings?.contactPhone} · {settings?.contactEmail}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
              <FooterColumn title="Cérémonie">
                <FooterLink onClick={() => handleNav('/a-propos')}>À propos</FooterLink>
                <FooterLink onClick={() => handleNav('/categories')}>Catégories</FooterLink>
                <FooterLink onClick={() => handleNav('/palmares')}>Palmarès</FooterLink>
                <FooterLink onClick={() => handleNav('/galerie')}>Galerie</FooterLink>
                <FooterLink onClick={() => handleNav('/agence')}>Royal Fashion Event</FooterLink>
              </FooterColumn>
              <FooterColumn title="Participer">
                <FooterLink onClick={() => handleNav('/inscription-talents')}>Inscription talents</FooterLink>
                <FooterLink onClick={() => handleNav('/candidature-defile')}>Candidature défilé</FooterLink>
                <FooterLink onClick={() => handleNav('/conferences-panels')}>Conférences & panels</FooterLink>
                <FooterLink onClick={() => handleNav('/billetterie')}>Billetterie</FooterLink>
                <FooterLink onClick={() => handleNav('/vote')}>Voter</FooterLink>
                <FooterLink onClick={() => handleNav('/soutenir')}>Faire un don</FooterLink>
                <FooterLink onClick={() => handleNav('/accreditation')}>Accréditation médias</FooterLink>
                <FooterLink onClick={() => handleNav('/dons')}>Solidarité</FooterLink>
              </FooterColumn>
              <FooterColumn title="Institutionnel">
                <FooterLink onClick={() => handleNav('/partenaires')}>Partenaires</FooterLink>
                <FooterLink onClick={() => handleNav('/contact')}>Contact</FooterLink>
                <FooterLink onClick={() => handleNav('/mentions-legales')}>Mentions légales</FooterLink>
                <FooterLink onClick={() => handleNav('/politique-confidentialite')}>Confidentialité</FooterLink>
                <FooterLink onClick={() => handleNav('/conditions-generales')}>Conditions générales</FooterLink>
                <FooterLink onClick={() => handleNav('/admin')}>Administration</FooterLink>
              </FooterColumn>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#080808]/10 pt-8 text-sm text-[#4A463F] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Africa Fashion Awards · Produit par Royal Fashion Event. {CONTACT.social}</p>
            <div className="flex flex-wrap items-center gap-6">
              {settings?.socialInstagram && (
                <a href={settings.socialInstagram} target="_blank" rel="noreferrer" className="hover:text-[#080808]">
                  Instagram
                </a>
              )}
              {settings?.socialFacebook && (
                <a href={settings.socialFacebook} target="_blank" rel="noreferrer" className="hover:text-[#080808]">
                  Facebook
                </a>
              )}
              {settings?.socialTiktok && (
                <a href={settings.socialTiktok} target="_blank" rel="noreferrer" className="hover:text-[#080808]">
                  TikTok
                </a>
              )}
              {settings?.socialLinkedin && (
                <a href={settings.socialLinkedin} target="_blank" rel="noreferrer" className="hover:text-[#080808]">
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
        <p className="footer-giant" aria-hidden="true">
          AFRICA
        </p>
      </footer>
    </div>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-4 text-sm font-medium tracking-[0.14em] uppercase text-[#73572A]">{title}</p>
      <ul className="space-y-3 text-sm text-[#4A463F]">{children}</ul>
    </div>
  );
}

function FooterLink({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <li>
      <button type="button" onClick={onClick} className="cursor-pointer text-left hover:text-[#080808]">
        {children}
      </button>
    </li>
  );
}
