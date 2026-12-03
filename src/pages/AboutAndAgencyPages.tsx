import { ArrowUpRight, Building2, Calendar, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PageBanner, Reveal, SafeImage } from '../components/EditorialUI';
import { EditionCopy } from './EditionCopy';

export function AboutPage() {
  const { data, navigate } = usePlatform();
  const edition = data?.activeEdition;
  const settings = data?.settings;

  return (
    <div>
      <PageBanner
        kicker="À propos de l’événement"
        title="Une scène internationale pour la mode africaine"
        description={settings?.tagline}
      />

      {/* Editorial Monograph Section — Ivory */}
      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-t-[220px] rounded-b-3xl border border-black/10 bg-[#171717]">
                <SafeImage
                  src="/red-carpet.jpg"
                  alt="Savoir-faire et histoire Africa Fashion Awards"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8E6B32]">
                Histoire & Identité
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                De la valorisation des ateliers à la reconnaissance mondiale
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#26231F]">
                {settings?.aboutHistory}
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-black/10 pt-8 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/10 bg-[#FCFBF8] p-6">
                  <h3 className="font-display text-lg font-bold text-[#080808]">Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A554C]">
                    {settings?.aboutMission}
                  </p>
                </div>
                <div className="rounded-2xl border border-black/10 bg-[#FCFBF8] p-6">
                  <h3 className="font-display text-lg font-bold text-[#080808]">Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A554C]">
                    {settings?.aboutVision}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Edition + Objectives + Program — Dark */}
      <section className="bg-[#080808] py-20 text-[#FCFBF8]">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <Reveal className="rounded-3xl border border-white/10 bg-[#171717] p-8 lg:col-span-5 lg:p-10">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C6A15B]">
                Édition en cours
              </p>
              <h3 className="font-display mt-3 text-2xl font-bold sm:text-3xl">
                {edition?.name || 'Africa Fashion Awards'}
              </h3>
              <p className="mt-3 text-base text-[#E2C27A]">{edition?.theme}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#A8A39A]">
                {edition?.description}
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-center gap-3">
                  <Calendar className="h-4 w-4 text-[#C6A15B]" />
                  <span>{edition?.eventDate}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#C6A15B]" />
                  <span>{edition?.location}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/billetterie')}
                  className="cursor-pointer rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808] hover:bg-[#E2C27A]"
                >
                  Réserver un pass
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/inscription-talents')}
                  className="cursor-pointer rounded-full border border-white/20 px-6 py-3 text-xs font-semibold text-[#FCFBF8] hover:border-[#C6A15B]"
                >
                  Déposer une candidature
                </button>
              </div>
            </Reveal>

            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C6A15B]">
                  Objectifs stratégiques
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {(settings?.aboutObjectives || []).map((obj, idx) => (
                    <div
                      key={obj}
                      className="rounded-2xl border border-white/10 bg-[#171717]/70 p-6"
                    >
                      <span className="font-display text-xs font-semibold text-[#C6A15B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-[#FCFBF8]/90">{obj}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C6A15B]">
                  Programme détaillé
                </p>
                <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#171717]/60">
                  {(settings?.programHighlights || []).map((step) => (
                    <div key={step.code} className="flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-baseline gap-4">
                        <span className="font-display text-sm font-bold text-[#C6A15B] tabular-nums">
                          {step.code}
                        </span>
                        <h4 className="font-display text-lg font-bold text-[#FCFBF8]">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-sm text-[#A8A39A] sm:max-w-sm sm:text-right">
                        {step.subtitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <EditionCopy />
    </div>
  );
}

export function AgencyPage() {
  const { data, navigate } = usePlatform();
  const settings = data?.settings;

  return (
    <div>
      <PageBanner
        kicker="Structure Organisatrice"
        title={settings?.agencyName || 'Royal Fashion Event'}
        description="Direction artistique, ingénierie événementielle et production internationale des Africa Fashion Awards."
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-[#171717]">
            <SafeImage
              src="/red-carpet.jpg"
              alt="Royal Fashion Event Pavillon"
              className="h-[340px] w-full object-cover sm:h-[460px]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#8E6B32]">
                Histoire, Mission & Activités
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                L’architecture d’un grand rendez-vous international
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#26231F]">
                {settings?.agencyDescription}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(settings?.agencyExpertise || []).map((item, idx) => (
                  <div key={item} className="rounded-2xl border border-black/10 bg-[#FCFBF8] p-6">
                    <span className="font-display text-xs font-bold text-[#8E6B32] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <p className="font-display mt-2 text-base font-bold text-[#080808]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-[#080808] p-8 text-[#FCFBF8] sm:p-10">
                <Building2 className="h-6 w-6 text-[#C6A15B]" />
                <h3 className="font-display mt-4 text-2xl font-bold">
                  Coordonnées officielles
                </h3>
                <div className="mt-6 space-y-4 text-sm text-[#A8A39A]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>{settings?.contactAddress}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>{settings?.contactPhone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>{settings?.contactEmail}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A]"
                >
                  <span>Contacter l’agence</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const PARTNER_LABELS: Record<string, string> = {
  sponsor: 'Sponsors',
  institutional: 'Partenaires institutionnels',
  media: 'Partenaires médias',
  technical: 'Partenaires techniques',
  official: 'Partenaires officiels',
};

export function PartnersPage() {
  const { data, editions, selectedEditionId, setSelectedEditionId, navigate } = (() => {
    const ctx = usePlatform();
    return {
      data: ctx.data,
      editions: ctx.data?.editions || [],
      selectedEditionId: ctx.selectedEditionId,
      setSelectedEditionId: ctx.setSelectedEditionId,
      navigate: ctx.navigate,
    };
  })();

  const partners = data?.partners || [];
  const activeEdition = data?.selectedEdition;

  return (
    <div>
      <PageBanner
        kicker="Mécénat & Alliances"
        title="Partenaires officiels"
        description="Les maisons, institutions, médias et partenaires techniques qui accompagnent le rayonnement des Africa Fashion Awards."
        rightSlot={
          editions.length > 1 ? (
            <select
              value={selectedEditionId || activeEdition?.id || ''}
              onChange={(e) => setSelectedEditionId(Number(e.target.value))}
              aria-label="Filtrer par édition"
              className="w-full rounded-full border border-white/20 bg-[#171717] px-5 py-3 text-sm text-[#FCFBF8]"
            >
              {editions.map((ed) => (
                <option key={ed.id} value={ed.id}>
                  {ed.name} ({ed.year})
                </option>
              ))}
            </select>
          ) : null
        }
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          {partners.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-col justify-between rounded-3xl border border-black/10 bg-[#FCFBF8] p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                        {PARTNER_LABELS[p.partnerType] || p.partnerType}
                      </span>
                      {p.websiteUrl && (
                        <a
                          href={p.websiteUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visiter ${p.name}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-[#080808] hover:border-[#C6A15B]"
                        >
                          <Globe className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    {p.logoUrl && (
                      <div className="mt-6 h-16 overflow-hidden">
                        <SafeImage
                          src={p.logoUrl}
                          alt={p.name}
                          className="h-full w-auto object-contain"
                          fallbackTitle={p.name}
                        />
                      </div>
                    )}
                    <h3 className="font-display mt-5 text-2xl font-bold">{p.name}</h3>
                    {p.description && (
                      <p className="mt-3 text-sm leading-relaxed text-[#5A554C]">{p.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-10 sm:p-14">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8E6B32]">
                Dossier Partenariat {activeEdition?.year || ''}
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold">
                Associez votre marque aux Africa Fashion Awards
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A554C]">
                Aucun partenaire n’est encore publié pour l’édition sélectionnée. Les partenaires officiels, sponsors, partenaires médias et institutionnels sont ajoutés directement par l’organisation depuis l’administration.
              </p>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#080808] px-7 py-3.5 text-sm font-semibold text-[#FCFBF8] hover:bg-[#171717]"
              >
                <span>Demander le dossier de partenariat</span>
                <ArrowUpRight className="h-4 w-4 text-[#C6A15B]" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function LegalPage({ type }: { type: 'legal' | 'privacy' | 'terms' }) {
  const { data } = usePlatform();
  const settings = data?.settings;

  const config = {
    legal: {
      kicker: 'Informations réglementaires',
      title: 'Mentions légales',
      content: settings?.legalNotice,
    },
    privacy: {
      kicker: 'Protection des données personnelles',
      title: 'Politique de confidentialité',
      content: settings?.privacyPolicy,
    },
    terms: {
      kicker: 'Cadre de participation',
      title: 'Conditions générales',
      content: settings?.termsConditions,
    },
  }[type];

  return (
    <div>
      <PageBanner kicker={config.kicker} title={config.title} />
      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <div className="max-w-3xl space-y-6 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 sm:p-12">
            <p className="text-base leading-relaxed text-[#26231F]">{config.content}</p>
            <div className="border-t border-black/10 pt-6 text-sm leading-relaxed text-[#5A554C]">
              <p className="font-display font-bold text-[#080808]">
                Organisation : {settings?.agencyName || 'Royal Fashion Event'}
              </p>
              <p className="mt-1">Siège : {settings?.contactAddress}</p>
              <p className="mt-1">Contact officiel : {settings?.contactEmail} · {settings?.contactPhone}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
