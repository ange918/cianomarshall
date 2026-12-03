import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PageBanner, SafeImage } from '../components/EditorialUI';

const GALLERY_CATEGORIES = [
  { id: 'all', label: 'Tous les médias' },
  { id: 'runway', label: 'Défilés' },
  { id: 'ceremony', label: 'Cérémonies' },
  { id: 'red_carpet', label: 'Tapis rouge' },
  { id: 'conference', label: 'Conférences & Panels' },
  { id: 'backstage', label: 'Backstage' },
  { id: 'archive', label: 'Éditions précédentes' },
];

export function GalleryPage() {
  const { data, selectedEditionId, setSelectedEditionId } = usePlatform();
  const editions = data?.editions || [];
  const selectedEdition = data?.selectedEdition;
  const gallery = data?.gallery || [];

  const [filterCat, setFilterCat] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (filterCat === 'all') return gallery;
    return gallery.filter((g) => g.categoryType === filterCat);
  }, [gallery, filterCat]);

  const activeItem = lightboxIdx !== null ? filteredItems[lightboxIdx] : null;

  return (
    <div>
      <PageBanner
        kicker="Archives Visuelles & Podiums"
        title="Galerie officielle"
        description="Photographies et vidéos des défilés, cérémonies de récompenses, tapis rouge, conférences et coulisses."
        rightSlot={
          editions.length > 1 ? (
            <select
              value={selectedEditionId || selectedEdition?.id || ''}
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

      <section className="bg-[#171717] py-20 text-[#FCFBF8] lg:py-24">
        <div className="wrap">
          {/* Interactive Filter Controls */}
          <div className="mb-10 flex flex-wrap gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilterCat(cat.id);
                  setLightboxIdx(null);
                }}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  filterCat === cat.id
                    ? 'bg-[#C6A15B] text-[#080808]'
                    : 'border border-white/15 bg-[#171717] text-[#FCFBF8]/80 hover:border-[#C6A15B]/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              {filteredItems.map((item, idx) => {
                const span =
                  idx % 5 === 0
                    ? 'md:col-span-7 aspect-[16/10]'
                    : idx % 5 === 1
                      ? 'md:col-span-5 aspect-[4/3]'
                      : 'md:col-span-4 aspect-[4/3]';

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className={`group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#171717] text-left ${span}`}
                  >
                    <SafeImage
                      src={item.thumbnailUrl || item.mediaUrl}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      fallbackTitle={item.title}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent" />
                    {item.mediaType === 'video' && (
                      <span className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C6A15B] text-[#080808]">
                        <Play className="h-4 w-4 fill-current" />
                      </span>
                    )}
                    <div className="absolute right-6 bottom-6 left-6">
                      <p className="text-xs uppercase tracking-wider text-[#C6A15B]">
                        {GALLERY_CATEGORIES.find((c) => c.id === item.categoryType)?.label || item.categoryType}
                      </p>
                      <h3 className="font-display mt-1 text-lg font-bold text-[#FCFBF8]">
                        {item.title}
                      </h3>
                      {item.caption && (
                        <p className="mt-1 line-clamp-1 text-xs text-[#A8A39A]">{item.caption}</p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-white/10 bg-[#171717] p-12 text-center">
              <p className="font-display text-xl font-bold text-[#FCFBF8]">
                Aucun média dans cette rubrique
              </p>
              <p className="mt-2 text-sm text-[#A8A39A]">
                Sélectionnez un autre filtre ou publiez de nouveaux visuels depuis l’espace d’administration.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Fullscreen Lightbox Viewer */}
      {activeItem && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Fermer la visionneuse"
            className="absolute top-6 right-6 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#171717] text-[#FCFBF8] hover:border-[#C6A15B]"
          >
            <X className="h-5 w-5" />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + filteredItems.length) % filteredItems.length)
                }
                aria-label="Média précédent"
                className="absolute left-4 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#171717] text-[#FCFBF8] hover:border-[#C6A15B] sm:left-8"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredItems.length)}
                aria-label="Média suivant"
                className="absolute right-4 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#171717] text-[#FCFBF8] hover:border-[#C6A15B] sm:right-8"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#171717]">
            <div className="max-h-[72vh] overflow-hidden bg-[#080808]">
              {activeItem.mediaType === 'video' ? (
                <div className="flex aspect-video items-center justify-center p-8 text-center">
                  <a
                    href={activeItem.mediaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-7 py-3.5 text-sm font-semibold text-[#080808]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>Lire la vidéo officielle</span>
                  </a>
                </div>
              ) : (
                <SafeImage
                  src={activeItem.mediaUrl}
                  alt={activeItem.title}
                  className="mx-auto max-h-[72vh] w-full object-contain"
                  fallbackTitle={activeItem.title}
                />
              )}
            </div>
            <div className="flex flex-col justify-between gap-2 border-t border-white/10 p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-bold text-[#FCFBF8]">
                  {activeItem.title}
                </h3>
                {activeItem.caption && (
                  <p className="mt-1 text-sm text-[#A8A39A]">{activeItem.caption}</p>
                )}
              </div>
              <span className="text-xs text-[#C6A15B] tabular-nums">
                {lightboxIdx + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
