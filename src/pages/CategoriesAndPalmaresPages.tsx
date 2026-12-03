import { ArrowRight, ArrowUpRight, Award } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PageBanner, SafeImage } from '../components/EditorialUI';

export function CategoriesPage() {
  const { data, selectedEditionId, setSelectedEditionId, navigate } = usePlatform();
  const editions = data?.editions || [];
  const selectedEdition = data?.selectedEdition;
  const categories = data?.categories || [];
  const nominees = data?.nominees || [];

  return (
    <div>
      <PageBanner
        kicker="Distinctions de l’édition"
        title="Catégories officielles"
        description="Huit disciplines majeures célébrant les créateurs, l’image, la scène et la structuration de l’industrie mode africaine."
        rightSlot={
          editions.length > 1 ? (
            <select
              value={selectedEditionId || selectedEdition?.id || ''}
              onChange={(e) => setSelectedEditionId(Number(e.target.value))}
              aria-label="Sélectionner une édition"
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
          <div className="space-y-8">
            {categories.map((cat, idx) => {
              const catNomineesCount = nominees.filter((n) => n.categoryId === cat.id).length;
              const isReversed = idx % 2 === 1;

              return (
                <div
                  key={cat.id}
                  className="grid grid-cols-1 overflow-hidden rounded-3xl border border-black/10 bg-[#FCFBF8] lg:grid-cols-12"
                >
                  <div
                    className={`min-h-[260px] bg-[#171717] lg:col-span-5 ${
                      isReversed ? 'lg:order-2' : ''
                    }`}
                  >
                    <SafeImage
                      src={cat.imageUrl || '/red-carpet.jpg'}
                      alt={cat.name}
                      className="h-full w-full object-cover"
                      fallbackTitle={cat.name}
                    />
                  </div>
                  <div
                    className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-7 ${
                      isReversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                        <span className="tabular-nums">{String(idx + 1).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cat.trophyName || 'Trophée Africa Fashion Awards'}</span>
                        <span aria-hidden="true">·</span>
                        <span>{catNomineesCount} nominé(s) publié(s)</span>
                      </div>
                      <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#080808]">
                        {cat.name}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-[#4A463F]">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-black/10 pt-6">
                      <button
                        type="button"
                        onClick={() => navigate('/vote')}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#080808] px-6 py-3 text-xs font-semibold text-[#FCFBF8] hover:bg-[#171717]"
                      >
                        <span>Voir les nominés</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
                      </button>

                      {selectedEdition?.applicationsOpen && cat.applicationsOpen && (
                        <button
                          type="button"
                          onClick={() => navigate('/inscription-talents')}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808] hover:bg-[#E2C27A]"
                        >
                          <span>Déposer une candidature</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PalmaresPage() {
  const { data, selectedEditionId, setSelectedEditionId, navigate } = usePlatform();
  const editions = data?.editions || [];
  const selectedEdition = data?.selectedEdition;
  const categories = data?.categories || [];
  const winners = data?.winners || [];

  return (
    <div>
      <PageBanner
        kicker="Lauréats & Distinctions"
        title="Palmarès officiel"
        description="Consultez les résultats officiels validés par le jury et publiés par le comité d’organisation pour chaque édition."
        rightSlot={
          <div className="space-y-2">
            <label htmlFor="palmares-edition" className="block text-xs uppercase tracking-wider text-[#C6A15B]">
              Édition consultée
            </label>
            <select
              id="palmares-edition"
              value={selectedEditionId || selectedEdition?.id || ''}
              onChange={(e) => setSelectedEditionId(Number(e.target.value))}
              className="w-full rounded-full border border-white/20 bg-[#171717] px-5 py-3 text-sm text-[#FCFBF8]"
            >
              {editions.map((ed) => (
                <option key={ed.id} value={ed.id}>
                  {ed.name} — {ed.year}
                </option>
              ))}
            </select>
          </div>
        }
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          {winners.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {winners.map((winner) => {
                const cat = categories.find((c) => c.id === winner.categoryId);
                return (
                  <article
                    key={winner.id}
                    className="overflow-hidden rounded-3xl border border-black/10 bg-[#FCFBF8]"
                  >
                    <div className="aspect-[3/4] bg-[#171717]">
                      <SafeImage
                        src={winner.photoUrl}
                        alt={winner.name}
                        className="h-full w-full object-cover"
                        fallbackTitle={winner.name}
                      />
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                        <Award className="h-4 w-4 text-[#C6A15B]" />
                        <span>{cat?.name || 'Catégorie officielle'}</span>
                      </div>
                      <h2 className="font-display mt-3 text-2xl font-bold">{winner.name}</h2>
                      <p className="mt-1 text-sm text-[#5A554C]">
                        {winner.distinctionTitle || cat?.trophyName || 'Lauréat Officiel'}
                        {winner.country ? ` · ${winner.country}` : ''}
                      </p>
                      {winner.bio && (
                        <p className="mt-4 text-sm leading-relaxed text-[#4A463F]">{winner.bio}</p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 lg:grid-cols-12 lg:p-14">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8E6B32]">
                  {selectedEdition?.name || 'Édition active'}
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight">
                  Palmarès en cours de délibération
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5A554C]">
                  Les lauréats de cette édition n’ont pas encore été publiés. Les résultats officiels ne sont affichés qu’après clôture des votes, délibération du jury et validation depuis l’espace d’administration.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/vote')}
                    className="cursor-pointer rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808] hover:bg-[#E2C27A]"
                  >
                    Participer aux votes
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/categories')}
                    className="cursor-pointer rounded-full border border-black/15 px-6 py-3 text-xs font-semibold text-[#080808]"
                  >
                    Voir les catégories
                  </button>
                </div>
              </div>
              <div className="overflow-hidden rounded-2xl lg:col-span-5">
                <SafeImage
                  src="/red-carpet.jpg"
                  alt="Trophée officiel Africa Fashion Awards"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
