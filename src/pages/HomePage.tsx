import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { usePlatform } from '../context/PlatformContext';
import { AnimatedCounter, Eyebrow, Reveal, SafeImage, SectionRule } from '../components/EditorialUI';

const PILLARS = [
  { label: 'Catégories & Trophées', path: '/categories' },
  { label: 'Défilés Officiels', path: '/candidature-defile' },
  { label: 'Conférences & Panels', path: '/conferences-panels' },
  { label: 'Billetterie Officielle', path: '/billetterie' },
];

const DISCIPLINES = [
  { label: 'Mannequins', path: '/categories', className: 'bg-[#FCFBF8]' },
  { label: 'Haute Couture', path: '/categories', className: '-rotate-6 bg-[#E2C27A]/80' },
  { label: 'Photographes', path: '/categories', className: 'rotate-3 bg-[#FCFBF8]' },
  { label: 'Jeunes Stylistes', path: '/inscription-talents', className: 'bg-[#C6A15B] font-semibold' },
  { label: 'Défilés Officiels', path: '/candidature-defile', className: '-rotate-3 bg-[#080808] font-semibold text-[#FCFBF8]' },
  { label: 'Conférences & Panels', path: '/conferences-panels', className: 'bg-[#FCFBF8]' },
  { label: 'Billetterie & Gala', path: '/billetterie', className: 'rotate-2 bg-[#F5F2EA]' },
];

export function HomePage() {
  const { data, navigate } = usePlatform();
  const reduce = useReducedMotion();

  const activeEdition = data?.activeEdition;
  const settings = data?.settings;
  const categories = data?.categories || [];
  const nominees = data?.nominees || [];
  const prevWinners = data?.previousEditionWinners || [];
  const gallery = data?.gallery || [];
  const partners = data?.partners || [];
  const program = settings?.programHighlights || [];

  const heroLines = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <div>
      <section className="home-hero relative flex min-h-[100svh] items-center overflow-hidden bg-[#080808] pt-28 pb-32 text-center text-[#FCFBF8] lg:pt-36 lg:pb-40">
        <div className="grain" aria-hidden="true" />
        <p className="watermark" aria-hidden="true">
          AFRICA
        </p>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(198,161,91,0.2),transparent_55%)]"
        />

        <motion.div
          className="wrap relative z-10"
          initial={reduce ? false : 'hidden'}
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.05 } },
          }}
        >
          <motion.div variants={heroLines}>
            <Eyebrow light className="mb-8">
              {activeEdition ? `Édition ${activeEdition.year}` : 'Édition Officielle'}
            </Eyebrow>
          </motion.div>

          <motion.h1
            variants={heroLines}
            className="font-display mx-auto max-w-4xl text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[0.98] font-semibold tracking-[-0.045em]"
          >
            Célébrer l’excellence créative
            <span className="mt-1 block">
              de la mode <em className="font-serif font-normal text-[#E2C27A]">africaine.</em>
            </span>
          </motion.h1>

          <motion.p
            variants={heroLines}
            className="mx-auto mt-6 max-w-xl font-display text-xl font-medium tracking-[-0.03em] text-[#FCFBF8] sm:text-2xl"
          >
            {activeEdition?.name || 'Africa Fashion Awards'}
          </motion.p>
          <motion.p variants={heroLines} className="mx-auto mt-2 max-w-2xl font-serif text-2xl text-[#E2C27A] sm:text-3xl">
            {activeEdition?.theme || 'Héritage Sculptural & Rayonnement International'}
          </motion.p>

          <motion.p
            variants={heroLines}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#FCFBF8]/85 sm:text-lg"
          >
            {activeEdition?.description || settings?.tagline}
          </motion.p>

          <motion.p variants={heroLines} className="mt-6 text-sm text-[#A8A39A]">
            <span className="text-[#FCFBF8]">{activeEdition?.eventDate || 'Décembre 2026'}</span>
            <span aria-hidden="true" className="mx-3 text-[#C6A15B]">
              ·
            </span>
            <span className="text-[#FCFBF8]">{activeEdition?.location || 'Lieu officiel'}</span>
          </motion.p>

          <motion.div variants={heroLines} className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/inscription-talents')}
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#C6A15B] px-6 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A]"
            >
              <span>Participer à l’édition</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/a-propos')}
              className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[#FCFBF8]/30 px-6 text-sm font-semibold text-[#FCFBF8] hover:border-[#C6A15B] hover:text-[#E2C27A]"
            >
              <span>Découvrir l’événement</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>

          <motion.div variants={heroLines} className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            {PILLARS.map((pill) => (
              <button
                key={pill.path}
                type="button"
                onClick={() => navigate(pill.path)}
                className="cursor-pointer text-sm text-[#A8A39A] hover:text-[#E2C27A]"
              >
                {pill.label}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </section>

      <section className="bg-[#F5F2EA] pt-16 pb-24 text-[#080808] lg:pt-20 lg:pb-32">
        <div className="wrap">
          <Reveal>
            <figure className="overflow-hidden rounded-3xl bg-[#171717]">
              <SafeImage
                src={activeEdition?.heroImageUrl || '/red-carpet.jpg'}
                alt="Défilé officiel Africa Fashion Awards"
                className="aspect-[16/9] w-full object-cover sm:aspect-[16/7]"
                fallbackTitle="Africa Fashion Awards"
              />
              <figcaption className="flex items-center justify-between gap-4 px-6 py-4 text-sm text-[#FCFBF8]">
                <span className="text-[#E2C27A]">Défilé officiel</span>
                <span className="truncate text-[#A8A39A]">
                  {activeEdition?.theme || 'Héritage Sculptural & Rayonnement International'}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="mt-16 flex flex-col justify-between gap-8 lg:mt-24 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <Eyebrow>Institution & Rayonnement</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.04em]">
                <span className="text-[#73572A]">Africa Fashion</span> Awards
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/agence')}
              className="inline-flex h-12 cursor-pointer items-center gap-2 self-start text-base font-semibold text-[#080808] underline decoration-[#C6A15B] underline-offset-4 hover:text-[#73572A]"
            >
              <span>Découvrir Royal Fashion Event</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="relative flex h-full min-h-[440px] flex-col justify-between overflow-hidden rounded-3xl border border-[#080808]/8 bg-[#FCFBF8] p-8">
                <div className="pointer-events-none absolute top-0 right-0 h-64 w-72 overflow-hidden sm:h-80 sm:w-80">
                  <SafeImage
                    src="/red-carpet.jpg"
                    alt="Atelier haute couture africaine"
                    className="h-full w-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#FCFBF8] via-[#FCFBF8]/70 to-transparent" />
                </div>
                <div className="relative z-10 max-w-xs">
                  <h3 className="font-display text-3xl font-medium tracking-[-0.04em]">Catégories & Pôles</h3>
                  <p className="mt-4 text-base leading-relaxed text-[#4A463F]">{settings?.aboutMission}</p>
                </div>
                <div className="relative z-10 mt-12 flex flex-wrap items-end gap-2">
                  {DISCIPLINES.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => navigate(item.path)}
                      className={`cursor-pointer rounded-full border border-[#080808]/10 px-4 py-2 text-sm text-[#080808] hover:-translate-y-1 ${item.className}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              <Reveal delay={0.07} className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl bg-[#C6A15B] p-8 text-[#080808]">
                <svg aria-hidden="true" viewBox="0 0 220 220" className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 text-[#080808]/[0.07]">
                  <circle cx="150" cy="150" r="115" fill="none" stroke="currentColor" strokeWidth="34" />
                  <circle cx="150" cy="150" r="65" fill="none" stroke="currentColor" strokeWidth="22" />
                </svg>
                <p className="font-display relative z-10 flex items-baseline gap-1 text-6xl font-medium tracking-[-0.05em]">
                  <AnimatedCounter value={activeEdition?.statsCategories ?? categories.length} />
                  <span className="text-2xl">+</span>
                </p>
                <p className="relative z-10 text-base">Catégories officielles</p>
              </Reveal>

              <Reveal delay={0.14} className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-[#080808]/8 bg-[#FCFBF8] p-8">
                <span className="absolute top-6 right-6 text-2xl text-[#8E6B32]" aria-hidden="true">
                  ✦
                </span>
                <p className="font-display flex items-baseline gap-3 text-6xl font-medium tracking-[-0.05em]">
                  <AnimatedCounter value={activeEdition?.statsEditions ?? 1} />
                  <span className="text-2xl">{(activeEdition?.statsEditions ?? 1) > 1 ? 'éditions' : 'édition'}</span>
                </p>
                <p className="text-base text-[#4A463F]">Architecture multi-éditions</p>
              </Reveal>

              <Reveal delay={0.21} className="flex min-h-[220px] flex-col justify-between rounded-3xl border border-[#080808]/8 bg-[#FCFBF8] p-8">
                <div className="flex items-center">
                  <div className="flex -space-x-3">
                    {[
                      ['/red-carpet.jpg', 'Talent Africa Fashion Awards'],
                      ['/red-carpet.jpg', 'Créateur Africa Fashion Awards'],
                      ['/red-carpet.jpg', 'Make-up Africa Fashion Awards'],
                    ].map(([src, alt]) => (
                      <div key={alt} className="h-12 w-12 overflow-hidden rounded-full border-2 border-[#FCFBF8] bg-[#171717]">
                        <SafeImage src={src} alt={alt} className="h-full w-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/inscription-talents')}
                    aria-label="Déposer une candidature talent"
                    className="-ml-2 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-[#FCFBF8] bg-[#C6A15B] text-[#080808]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-base leading-snug text-[#26231F]">
                  {(activeEdition?.statsTalents && activeEdition.statsTalents > 0
                    ? activeEdition.statsTalents
                    : nominees.length) > 0
                    ? `${activeEdition?.statsTalents || nominees.length} talents publiés pour l’édition.`
                    : 'Les talents & créateurs de la mode africaine.'}
                </p>
              </Reveal>

              <Reveal delay={0.28} className="relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-3xl border border-[#080808]/8 bg-[#FCFBF8] p-8">
                <svg aria-hidden="true" viewBox="0 0 220 220" className="pointer-events-none absolute -right-12 -bottom-12 h-52 w-52 text-[#080808]/[0.05]">
                  <circle cx="150" cy="150" r="115" fill="none" stroke="currentColor" strokeWidth="34" />
                  <circle cx="150" cy="150" r="65" fill="none" stroke="currentColor" strokeWidth="22" />
                </svg>
                <p className="font-display relative z-10 flex items-baseline gap-2 text-6xl font-medium tracking-[-0.05em]">
                  {activeEdition?.statsCountries && activeEdition.statsCountries > 0 ? (
                    <>
                      <AnimatedCounter value={activeEdition.statsCountries} />
                      <span className="text-2xl">pays</span>
                    </>
                  ) : (
                    <>
                      5<span className="text-2xl">+</span>
                    </>
                  )}
                </p>
                <p className="relative z-10 text-base text-[#4A463F]">
                  {activeEdition?.statsCountries && activeEdition.statsCountries > 0
                    ? 'Rayonnement international'
                    : 'Corps de métier récompensés'}
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <SectionRule />

      <section className="bg-[#080808] py-24 text-[#FCFBF8] lg:py-32">
        <div className="wrap">
          <div className="mb-16 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow light>Temps forts de l’édition</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-semibold">
                <span className="text-[#A8A39A]">Un programme</span> en quatre actes majeurs
              </h2>
            </div>
            <p className="text-base leading-relaxed text-[#A8A39A] lg:col-span-5">
              De la réflexion sectorielle en conférence à la consécration sur scène lors du gala officiel, chaque séquence valorise l’industrie de la mode africaine.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {program.map((item, idx) => {
              const isTopArch = idx % 2 === 0;
              const isPhoto = idx === 0;
              const isGold = idx === 2;
              return (
                <Reveal key={item.code} delay={idx * 0.07} className="flex flex-col gap-6">
                  {!isTopArch && (
                    <div>
                      <p className="text-sm font-medium tracking-[0.14em] text-[#C6A15B]">{item.code}</p>
                      <p className="mt-2 text-base leading-relaxed text-[#A8A39A]">{item.subtitle}</p>
                    </div>
                  )}
                  <div
                    className={`relative flex h-64 flex-col items-center justify-center overflow-hidden p-8 text-center ${
                      isTopArch ? 'rounded-t-[160px] rounded-b-3xl' : 'rounded-b-[160px] rounded-t-3xl'
                    } ${isPhoto ? 'bg-[#171717] text-[#FCFBF8]' : isGold ? 'bg-[#C6A15B] text-[#080808]' : 'bg-[#F5F2EA] text-[#080808]'}`}
                  >
                    {isPhoto && (
                      <>
                        <SafeImage
                          src="/red-carpet.jpg"
                          alt={item.title}
                          className="absolute inset-0 h-full w-full object-cover opacity-40"
                        />
                        <div className="absolute inset-0 bg-[#080808]/50" />
                      </>
                    )}
                    <h3 className="font-display relative z-10 text-2xl font-semibold tracking-[-0.03em]">{item.title}</h3>
                  </div>
                  {isTopArch && (
                    <div>
                      <p className="text-sm font-medium tracking-[0.14em] text-[#C6A15B]">{item.code}</p>
                      <p className="mt-2 text-base leading-relaxed text-[#A8A39A]">{item.subtitle}</p>
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionRule />

      <section className="bg-[#080808] py-24 text-[#FCFBF8] lg:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow light>Distinctions Officielles</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-semibold">
                <span className="text-[#A8A39A]">Les catégories</span> de l’édition
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/categories')}
              className="inline-flex h-12 cursor-pointer items-center gap-2 self-start rounded-full border border-[#FCFBF8]/25 px-6 text-sm font-semibold hover:border-[#C6A15B] hover:text-[#E2C27A]"
            >
              <span>Toutes les catégories</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="border-t border-[#FCFBF8]/12">
            {categories.map((cat, index) => (
              <Reveal key={cat.id} delay={(index % 4) * 0.07}>
                <button
                  type="button"
                  onClick={() => navigate('/categories')}
                  className="group grid w-full cursor-pointer grid-cols-1 gap-3 border-b border-[#FCFBF8]/12 py-8 text-left md:grid-cols-12 md:items-baseline md:gap-6"
                >
                  <span className="font-display text-sm text-[#C6A15B] tabular-nums md:col-span-1">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] group-hover:text-[#E2C27A] md:col-span-4 sm:text-3xl">
                    {cat.name}
                  </h3>
                  <p className="text-base leading-relaxed text-[#A8A39A] md:col-span-5">{cat.description}</p>
                  <span className="inline-flex items-center gap-2 text-sm text-[#C6A15B] md:col-span-2 md:justify-end">
                    {cat.trophyName || 'Trophée officiel'}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F2EA] py-24 text-[#080808] lg:py-32">
        <div className="wrap">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Sélection Officielle & Votes</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-semibold">
                <span className="text-[#73572A]">Nominés</span> de l’édition active
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/vote')}
              className="inline-flex h-12 cursor-pointer items-center gap-2 self-start rounded-full bg-[#080808] px-6 text-sm font-semibold text-[#FCFBF8] hover:bg-[#171717]"
            >
              <span>Accéder à l’espace de vote</span>
              <ArrowUpRight className="h-4 w-4 text-[#C6A15B]" aria-hidden="true" />
            </button>
          </div>

          {nominees.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {nominees.slice(0, 4).map((nominee, index) => {
                const cat = categories.find((c) => c.id === nominee.categoryId);
                return (
                  <Reveal key={nominee.id} delay={index * 0.07}>
                    <article className="overflow-hidden rounded-3xl bg-[#FCFBF8]">
                      <div className="aspect-[3/4] overflow-hidden bg-[#171717]">
                        <SafeImage
                          src={nominee.photoUrl}
                          alt={nominee.name}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                          fallbackTitle={nominee.name}
                        />
                      </div>
                      <div className="flex items-end justify-between gap-4 p-6">
                        <div>
                          <p className="text-sm text-[#73572A]">
                            {String(index + 1).padStart(2, '0')} · {cat?.name || 'Catégorie officielle'}
                            {nominee.country ? ` · ${nominee.country}` : ''}
                          </p>
                          <h3 className="font-display mt-2 text-2xl font-semibold">{nominee.name}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => navigate('/vote')}
                          aria-label={`Voir le profil de ${nominee.name}`}
                          className="inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#080808]/15 hover:border-[#C6A15B]"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-[#FCFBF8] p-8 lg:grid-cols-12 lg:p-12">
              <div className="lg:col-span-7">
                <Eyebrow>Publication des nominations</Eyebrow>
                <h3 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
                  Les candidatures de l’édition sont ouvertes
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A463F]">
                  Aucun profil nominé n’a encore été publié par le comité pour cette édition. Les professionnels de la mode peuvent dès à présent soumettre leur dossier et les administrateurs peuvent publier les profils retenus.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/inscription-talents')}
                    className="h-12 cursor-pointer rounded-full bg-[#C6A15B] px-6 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A]"
                  >
                    Déposer une candidature talent
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/candidature-defile')}
                    className="h-12 cursor-pointer rounded-full border border-[#080808]/15 px-6 text-sm font-semibold hover:border-[#080808]"
                  >
                    Candidater au défilé
                  </button>
                </div>
              </div>
              <div className="h-72 overflow-hidden rounded-3xl lg:col-span-5">
                <SafeImage
                  src="/red-carpet.jpg"
                  alt="Sélection officielle Africa Fashion Awards"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          )}

          <div className="mt-20 border-t border-[#080808]/10 pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>Archives & Distinctions</Eyebrow>
                <h3 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">
                  Palmarès des éditions précédentes
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/palmares')}
                className="inline-flex cursor-pointer items-center gap-2 text-base font-semibold hover:text-[#73572A]"
              >
                <span>Consulter tout le palmarès</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {prevWinners.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                {prevWinners.slice(0, 3).map((winner) => (
                  <div key={winner.id} className="rounded-3xl bg-[#FCFBF8] p-8">
                    <p className="text-sm text-[#73572A]">{winner.distinctionTitle || 'Lauréat Officiel'}</p>
                    <h4 className="font-display mt-2 text-2xl font-semibold">{winner.name}</h4>
                    <p className="mt-2 text-base text-[#4A463F]">{winner.country}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-base text-[#4A463F]">
                Les résultats officiels sont publiés dans la rubrique Palmarès dès validation définitive par l’administration.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#080808] py-24 text-[#FCFBF8] lg:py-32">
        <div className="wrap">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow light>Regards & Archives Visuelles</Eyebrow>
              <h2 className="font-display mt-4 text-[clamp(2rem,4vw,3.25rem)] font-semibold">Galerie éditoriale</h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/galerie')}
              className="inline-flex cursor-pointer items-center gap-2 text-base text-[#E2C27A] hover:underline"
            >
              <span>Explorer la galerie complète</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
            {gallery.slice(0, 3).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate('/galerie')}
                className="group relative h-96 min-w-[84%] shrink-0 cursor-pointer snap-start overflow-hidden rounded-3xl bg-[#171717] text-left sm:min-w-[48%] lg:min-w-[32%]"
              >
                <SafeImage
                  src={item.mediaUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackTitle={item.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/15 to-transparent" />
                <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#E2C27A]">
                      {String(idx + 1).padStart(2, '0')} · {item.categoryType}
                    </p>
                    <p className="font-display mt-1 text-xl font-semibold">{item.title}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#E2C27A]" aria-hidden="true" />
                </div>
              </button>
            ))}
          </div>

          <div className="mt-20 border-t border-[#FCFBF8]/12 pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <Eyebrow light>Soutiens & Mécénat</Eyebrow>
                <h3 className="font-display mt-4 text-3xl font-semibold sm:text-4xl">Partenaires officiels</h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/partenaires')}
                className="inline-flex cursor-pointer items-center gap-2 text-base text-[#A8A39A] hover:text-[#FCFBF8]"
              >
                <span>Voir l’espace partenaires</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {partners.length > 0 ? (
              <div className="mt-8 grid grid-cols-2 gap-px bg-[#FCFBF8]/10 sm:grid-cols-3 lg:grid-cols-5">
                {partners.map((partner) => (
                  <div key={partner.id} className="bg-[#080808] px-4 py-8 text-center">
                    <p className="font-display text-base font-semibold">{partner.name}</p>
                    <p className="mt-2 text-sm text-[#A8A39A]">
                      {partner.partnerType === 'official' ? 'Partenaire officiel' : partner.partnerType}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#FCFBF8]/12 py-6">
                <p className="max-w-xl text-base text-[#A8A39A]">
                  Les sponsors, partenaires institutionnels et médias de l’édition sont publiés ici après validation.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="cursor-pointer text-sm font-semibold text-[#C6A15B] hover:text-[#E2C27A]"
                >
                  Devenir partenaire →
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#C6A15B] py-24 text-center text-[#080808] lg:py-32">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[18vw] leading-none font-bold tracking-[-0.06em] text-[#080808]/10"
        >
          AFRICA
        </p>
        <div className="wrap relative">
          <p className="text-sm font-medium tracking-[0.14em] uppercase text-[#080808]/75">
            Rejoignez la cérémonie internationale
          </p>
          <h2 className="font-display mx-auto mt-4 max-w-4xl text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] font-semibold">
            Candidatez, assistez aux défilés ou soutenez vos créateurs favoris
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/billetterie')}
              className="h-12 cursor-pointer rounded-full bg-[#080808] px-6 text-sm font-semibold text-[#FCFBF8] hover:bg-[#171717]"
            >
              Réserver un pass
            </button>
            <button
              type="button"
              onClick={() => navigate('/vote')}
              className="h-12 cursor-pointer rounded-full border border-[#080808]/30 px-6 text-sm font-semibold hover:bg-[#080808]/10"
            >
              Voter en ligne
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
