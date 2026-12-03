import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Share2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PageBanner, SafeImage } from '../components/EditorialUI';
import type { Nominee, TicketPass } from '../types/platform';

export function ConferencesPage() {
  const { data } = usePlatform();
  const conferences = data?.conferences || [];

  const [conferenceId, setConferenceId] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [profession, setProfession] = useState('');
  const [organization, setOrganization] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceCode: string; conferenceTitle: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const chosenId = Number(conferenceId || conferences[0]?.id);
    if (!chosenId) {
      setErrorMsg('Veuillez choisir un panel.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/conferences/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conferenceId: chosenId,
          fullName,
          profession,
          organization,
          country,
          phone,
          email,
          website_hp: websiteHp,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Erreur lors de l’inscription.');
      setReceipt({ referenceCode: json.referenceCode, conferenceTitle: json.conferenceTitle });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Sommets & Rencontres"
        title="Conférences et panels"
        description="Tables rondes professionnelles, masterclasses et échanges stratégiques autour de l’industrie de la mode africaine."
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Panels List */}
            <div className="space-y-6 lg:col-span-7">
              {conferences.map((conf, idx) => (
                <article
                  key={conf.id}
                  className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-8"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                    <span className="tabular-nums">Panel {String(idx + 1).padStart(2, '0')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {conf.scheduleTime}
                    </span>
                    {conf.locationRoom && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{conf.locationRoom}</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-display mt-3 text-2xl font-bold">{conf.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A463F]">
                    {conf.description}
                  </p>
                  {conf.speakers.length > 0 && (
                    <div className="mt-5 border-t border-black/10 pt-4 text-xs text-[#5A554C]">
                      <span className="font-semibold text-[#080808]">Intervenants : </span>
                      {conf.speakers.join(' · ')}
                    </div>
                  )}
                </article>
              ))}
            </div>

            {/* Registration Form */}
            <div className="lg:col-span-5">
              {receipt ? (
                <div className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#8E6B32]" />
                  <h3 className="font-display mt-4 text-2xl font-bold">Inscription confirmée</h3>
                  <p className="mt-2 text-sm text-[#5A554C]">{receipt.conferenceTitle}</p>
                  <div className="mt-5 rounded-2xl bg-[#080808] p-5 text-[#FCFBF8]">
                    <p className="text-xs uppercase tracking-wider text-[#C6A15B]">Référence</p>
                    <p className="font-display mt-1 text-xl font-bold tabular-nums">
                      {receipt.referenceCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="mt-6 cursor-pointer rounded-full border border-black/15 px-6 py-2.5 text-xs font-semibold"
                  >
                    Nouvelle inscription
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8"
                >
                  <input
                    type="text"
                    name="website_hp"
                    value={websiteHp}
                    onChange={(e) => setWebsiteHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />
                  <h3 className="font-display text-2xl font-bold">Réserver votre place</h3>
                  <p className="text-xs text-[#5A554C]">
                    L’inscription est enregistrée pour le contrôle d’accès aux salles.
                  </p>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Panel choisi *
                    </label>
                    <select
                      value={conferenceId || conferences[0]?.id || ''}
                      onChange={(e) => setConferenceId(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    >
                      {conferences.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Nom et prénom *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Profession *
                      </label>
                      <input
                        type="text"
                        required
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Organisation / Marque
                      </label>
                      <input
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Pays *
                      </label>
                      <input
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Adresse e-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>

                  {errorMsg && (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-full bg-[#080808] px-6 py-3.5 text-sm font-semibold text-[#FCFBF8] hover:bg-[#171717] disabled:opacity-50"
                  >
                    {submitting ? 'Enregistrement...' : 'Confirmer mon inscription'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TicketingPage() {
  const { data, refreshData } = usePlatform();
  const passes = data?.passes || [];
  const settings = data?.settings;

  const [selectedPass, setSelectedPass] = useState<TicketPass | null>(null);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [preferredChannel, setPreferredChannel] = useState<'whatsapp' | 'phone' | 'email'>('whatsapp');
  const [notes, setNotes] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceCode: string;
    passName: string;
    quantity: number;
    totalAmountFcfa: number;
  } | null>(null);

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPass) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/tickets/reserve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passId: selectedPass.id,
          fullName,
          email,
          phone,
          quantity,
          preferredChannel,
          notes,
          website_hp: websiteHp,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Erreur réservation.');
      setReceipt(json);
      refreshData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappNumber = (settings?.contactWhatsapp || '').replace(/[^\d]/g, '');

  return (
    <div>
      <PageBanner
        kicker="Accès Officiels & Gala"
        title="Billetterie"
        description="Découvrez les formules de participation et réservez votre pass via notre formulaire ou directement par WhatsApp, téléphone et e-mail."
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {passes.map((pass, idx) => {
              const capacityPublished = pass.availableQuantity > 0;
              const remaining = capacityPublished
                ? Math.max(0, pass.availableQuantity - pass.soldOrReservedCount)
                : null;
              const isFeatured = idx === passes.length - 1;
              return (
                <div
                  key={pass.id}
                  className={`flex flex-col justify-between rounded-3xl p-8 sm:p-10 ${
                    isFeatured
                      ? 'bg-[#080808] text-[#FCFBF8]'
                      : 'border border-black/10 bg-[#FCFBF8] text-[#080808]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-wider">
                      <span className={isFeatured ? 'text-[#C6A15B]' : 'text-[#8E6B32]'}>
                        {capacityPublished
                          ? `${remaining} place(s) disponible(s)`
                          : 'Places communiquées par l’organisation'}
                      </span>
                    </div>
                    <h2 className="font-display mt-3 text-2xl font-bold">{pass.name}</h2>
                    <p className="font-display mt-4 text-3xl font-extrabold tabular-nums">
                      {pass.priceFcfa > 0
                        ? `${pass.priceFcfa.toLocaleString('fr-FR')} ${pass.currencyLabel}`
                        : pass.currencyLabel}
                    </p>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isFeatured ? 'text-[#A8A39A]' : 'text-[#5A554C]'
                      }`}
                    >
                      {pass.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-6 text-sm">
                      {pass.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {pass.conditions && (
                      <p
                        className={`mt-5 text-xs ${
                          isFeatured ? 'text-[#A8A39A]' : 'text-[#5A554C]'
                        }`}
                      >
                        {pass.conditions}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={capacityPublished && remaining === 0}
                    onClick={() => {
                      setSelectedPass(pass);
                      setReceipt(null);
                      setErrorMsg(null);
                    }}
                    className={`mt-8 w-full cursor-pointer rounded-full px-6 py-3.5 text-sm font-semibold transition-colors disabled:opacity-40 ${
                      isFeatured
                        ? 'bg-[#C6A15B] text-[#080808] hover:bg-[#E2C27A]'
                        : 'bg-[#080808] text-[#FCFBF8] hover:bg-[#171717]'
                    }`}
                  >
                    {capacityPublished && remaining === 0 ? 'Complet' : 'Réserver ce pass'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Direct Channels Info */}
          <div className="mt-14 grid grid-cols-1 gap-6 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 sm:grid-cols-3">
            <div className="flex items-start gap-4">
              <MessageCircle className="mt-1 h-5 w-5 text-[#8E6B32]" />
              <div>
                <h3 className="font-display font-bold">Réservation WhatsApp</h3>
                <p className="mt-1 text-sm text-[#5A554C]">{settings?.contactWhatsapp}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 text-[#8E6B32]" />
              <div>
                <h3 className="font-display font-bold">Ligne directe Billetterie</h3>
                <p className="mt-1 text-sm text-[#5A554C]">{settings?.contactPhone}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="mt-1 h-5 w-5 text-[#8E6B32]" />
              <div>
                <h3 className="font-display font-bold">Réservation par E-mail</h3>
                <p className="mt-1 text-sm text-[#5A554C]">{settings?.contactEmail}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reservation Modal */}
      {selectedPass && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-[#FCFBF8] p-8 text-[#080808]">
            <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                  Demande de réservation
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold">{selectedPass.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPass(null)}
                aria-label="Fermer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {receipt ? (
              <div className="mt-6 space-y-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#8E6B32]" />
                <h4 className="font-display text-xl font-bold">Demande enregistrée</h4>
                <div className="rounded-2xl bg-[#080808] p-5 text-[#FCFBF8]">
                  <p className="text-xs uppercase tracking-wider text-[#C6A15B]">Référence</p>
                  <p className="font-display mt-1 text-xl font-bold tabular-nums">
                    {receipt.referenceCode}
                  </p>
                  <p className="mt-2 text-xs text-[#A8A39A]">
                    {receipt.quantity} × {receipt.passName}
                    {receipt.totalAmountFcfa > 0
                      ? ` · Total : ${receipt.totalAmountFcfa.toLocaleString('fr-FR')} FCFA`
                      : ''}
                  </p>
                </div>
                <p className="text-xs text-[#5A554C]">
                  Finalisez la confirmation avec notre équipe billetterie via votre canal préféré :
                </p>
                <div className="flex flex-col gap-2.5">
                  {whatsappNumber && (
                    <a
                      href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        `Bonjour Africa Fashion Awards, je souhaite confirmer ma réservation ${receipt.referenceCode} (${receipt.quantity} x ${receipt.passName}).`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808]"
                    >
                      Confirmer sur WhatsApp
                    </a>
                  )}
                  <a
                    href={`mailto:${settings?.contactEmail}?subject=${encodeURIComponent(
                      `Confirmation Pass ${receipt.referenceCode}`,
                    )}`}
                    className="rounded-full border border-black/15 px-6 py-3 text-xs font-semibold"
                  >
                    Confirmer par E-mail
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleReserve} className="mt-6 space-y-4">
                <input
                  type="text"
                  name="website_hp"
                  value={websiteHp}
                  onChange={(e) => setWebsiteHp(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                />
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Quantité *
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Canal de confirmation
                    </label>
                    <select
                      value={preferredChannel}
                      onChange={(e) =>
                        setPreferredChannel(e.target.value as 'whatsapp' | 'phone' | 'email')
                      }
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    >
                      <option value="whatsapp">WhatsApp</option>
                      <option value="phone">Téléphone</option>
                      <option value="email">E-mail</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                    Précisions (optionnel)
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                  />
                </div>
                {errorMsg && (
                  <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                    {errorMsg}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#080808] px-6 py-3.5 text-sm font-semibold text-[#FCFBF8]"
                >
                  {submitting ? 'Enregistrement...' : 'Enregistrer ma réservation'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function VotePage() {
  const { data, navigate } = usePlatform();
  const edition = data?.selectedEdition;
  const categories = data?.categories || [];
  const nominees = data?.nominees || [];

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [profileNominee, setProfileNominee] = useState<Nominee | null>(null);
  const [voteTarget, setVoteTarget] = useState<Nominee | null>(null);

  // Vote form states
  const [quantity, setQuantity] = useState(5);
  const [paymentMethod, setPaymentMethod] = useState('mobile_money');
  const [voterPhone, setVoterPhone] = useState('');
  const [voterEmail, setVoterEmail] = useState('');
  const [idempotencyKey, setIdempotencyKey] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [voteReceipt, setVoteReceipt] = useState<{
    transactionRef: string;
    status: string;
    totalAmountFcfa: number;
    quantity: number;
    paymentGatewayConfigured: boolean;
    message: string;
  } | null>(null);

  // Transaction status lookup
  const [lookupRef, setLookupRef] = useState('');
  const [lookupResult, setLookupResult] = useState<{
    transactionRef: string;
    status: string;
    quantity: number;
    totalAmountFcfa: number;
  } | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const unitPrice = edition?.votePriceFcfa ?? 200;

  const filteredNominees = useMemo(() => {
    return nominees.filter((n) => {
      const matchesCat = catFilter === 'all' || String(n.categoryId) === catFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        n.name.toLowerCase().includes(q) ||
        n.country.toLowerCase().includes(q) ||
        n.bio.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [nominees, catFilter, search]);

  const openVoteModal = (nominee: Nominee) => {
    setVoteTarget(nominee);
    setQuantity(5);
    setErrorMsg(null);
    setVoteReceipt(null);
    setIdempotencyKey(crypto.randomUUID());
  };

  const handleVoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!voteTarget) return;
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/votes/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nomineeId: voteTarget.id,
          quantity,
          paymentMethod,
          voterPhone,
          voterEmail,
          idempotencyKey,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Échec de la transaction.');
      setVoteReceipt(json);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError(null);
    setLookupResult(null);
    if (!lookupRef.trim()) return;
    try {
      const res = await fetch(`/api/votes/status/${encodeURIComponent(lookupRef.trim())}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Référence introuvable.');
      setLookupResult(json);
    } catch (err) {
      setLookupError(err instanceof Error ? err.message : 'Erreur.');
    }
  };

  const shareNominee = (nominee: Nominee) => {
    const shareText = `Soutenez ${nominee.name} aux Africa Fashion Awards !`;
    if (navigator.share) {
      navigator.share({ title: nominee.name, text: shareText, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${shareText} ${window.location.href}`).catch(() => {});
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Votes du Public · Sécurisé"
        title="Voter pour les nominés"
        description={
          unitPrice > 0
            ? `Tarif officiel configuré : ${unitPrice} FCFA par vote. Chaque transaction est vérifiée côté serveur avant comptabilisation.`
            : 'Le vote du public ouvrira lorsque les nominés seront publiés. Aucun tarif n’est affiché tant que l’organisation ne l’a pas fixé.'
        }
        rightSlot={
          <div className="rounded-2xl border border-white/10 bg-[#171717] p-4 text-xs text-[#A8A39A]">
            <div className="flex items-center gap-2 font-semibold text-[#E2C27A]">
              <ShieldCheck className="h-4 w-4" />
              <span>{edition?.votingOpen ? 'Période de vote ouverte' : 'Nominés pas encore publiés'}</span>
            </div>
            {edition?.votingDeadline && (
              <p className="mt-1">Clôture prévue : {edition.votingDeadline}</p>
            )}
          </div>
        }
      />

      <section className="bg-[#F5F2EA] py-16 text-[#080808]">
        <div className="wrap">
          {/* Search & Category Filter */}
          <div className="mb-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#5A554C]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un nominé ou un pays..."
                className="w-full rounded-full border border-black/15 bg-[#FCFBF8] py-3 pr-5 pl-11 text-sm text-[#080808]"
              />
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end">
              <button
                type="button"
                onClick={() => setCatFilter('all')}
                className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap ${
                  catFilter === 'all'
                    ? 'bg-[#080808] text-[#FCFBF8]'
                    : 'border border-black/15 bg-[#FCFBF8] text-[#080808]'
                }`}
              >
                Toutes les catégories
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCatFilter(String(c.id))}
                  className={`cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap ${
                    catFilter === String(c.id)
                      ? 'bg-[#080808] text-[#FCFBF8]'
                      : 'border border-black/15 bg-[#FCFBF8] text-[#080808]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Nominees Grid */}
          {filteredNominees.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredNominees.map((nominee) => {
                const cat = categories.find((c) => c.id === nominee.categoryId);
                return (
                  <article
                    key={nominee.id}
                    className="flex flex-col justify-between overflow-hidden rounded-3xl border border-black/10 bg-[#FCFBF8]"
                  >
                    <div className="aspect-[3/4] bg-[#171717]">
                      <SafeImage
                        src={nominee.photoUrl}
                        alt={nominee.name}
                        className="h-full w-full object-cover"
                        fallbackTitle={nominee.name}
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                          {cat?.name}
                          {nominee.country ? ` · ${nominee.country}` : ''}
                        </p>
                        <h2 className="font-display mt-2 text-xl font-bold">{nominee.name}</h2>
                        {nominee.bio && (
                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5A554C]">
                            {nominee.bio}
                          </p>
                        )}
                        {edition?.publicVoteCounts && (
                          <p className="font-display mt-4 text-sm font-bold text-[#080808] tabular-nums">
                            {nominee.voteCount.toLocaleString('fr-FR')} vote(s) vérifié(s)
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center gap-2 border-t border-black/10 pt-4">
                        <button
                          type="button"
                          disabled={!edition?.votingOpen}
                          onClick={() => openVoteModal(nominee)}
                          className="flex-1 cursor-pointer rounded-full bg-[#C6A15B] px-4 py-2.5 text-xs font-semibold text-[#080808] hover:bg-[#E2C27A] disabled:opacity-40"
                        >
                          Voter
                        </button>
                        <button
                          type="button"
                          onClick={() => setProfileNominee(nominee)}
                          className="cursor-pointer rounded-full border border-black/15 px-3.5 py-2.5 text-xs font-semibold"
                        >
                          Profil
                        </button>
                        <button
                          type="button"
                          onClick={() => shareNominee(nominee)}
                          aria-label={`Partager ${nominee.name}`}
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-10 text-center sm:p-14">
              <h2 className="font-display text-2xl font-bold">
                Aucun nominé publié pour cette sélection
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5A554C]">
                Les profils officiels des nominés sont publiés par l’équipe organisatrice après validation des candidatures.
              </p>
              <button
                type="button"
                onClick={() => navigate('/inscription-talents')}
                className="mt-6 cursor-pointer rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808]"
              >
                Déposer une candidature
              </button>
            </div>
          )}

          {/* Transaction Verification Lookup */}
          <div className="mt-14 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className="font-display text-xl font-bold">
                  Vérifier une transaction de vote
                </h3>
                <p className="mt-1 text-sm text-[#5A554C]">
                  Saisissez votre référence unique (AFA-VOTE-...) pour consulter son état de validation côté serveur.
                </p>
              </div>
              <form onSubmit={handleLookup} className="flex flex-col gap-3 sm:flex-row lg:col-span-6">
                <input
                  type="text"
                  value={lookupRef}
                  onChange={(e) => setLookupRef(e.target.value)}
                  placeholder="Ex. AFA-VOTE-..."
                  className="flex-1 rounded-full border border-black/15 bg-white px-5 py-3 text-sm"
                />
                <button
                  type="submit"
                  className="cursor-pointer rounded-full bg-[#080808] px-6 py-3 text-xs font-semibold text-[#FCFBF8]"
                >
                  Vérifier
                </button>
              </form>
            </div>
            {lookupError && <p className="mt-3 text-xs text-red-700">{lookupError}</p>}
            {lookupResult && (
              <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl bg-[#F5F2EA] px-5 py-3 text-xs">
                <span className="font-bold tabular-nums">{lookupResult.transactionRef}</span>
                <span>·</span>
                <span>{lookupResult.quantity} vote(s)</span>
                <span>·</span>
                <span className="tabular-nums">
                  {lookupResult.totalAmountFcfa.toLocaleString('fr-FR')} FCFA
                </span>
                <span>·</span>
                <span className="font-semibold text-[#8E6B32]">
                  Statut :{' '}
                  {lookupResult.status === 'verified'
                    ? 'Paiement vérifié — Votes comptabilisés'
                    : lookupResult.status === 'rejected'
                      ? 'Rejetée'
                      : 'En attente de confirmation du prestataire'}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Nominee Detail Modal */}
      {profileNominee && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#FCFBF8] text-[#080808]">
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="aspect-[3/4] bg-[#171717] sm:col-span-5">
                <SafeImage
                  src={profileNominee.photoUrl}
                  alt={profileNominee.name}
                  className="h-full w-full object-cover"
                  fallbackTitle={profileNominee.name}
                />
              </div>
              <div className="flex flex-col justify-between p-8 sm:col-span-7">
                <div>
                  <div className="flex items-start justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                      {categories.find((c) => c.id === profileNominee.categoryId)?.name}
                    </p>
                    <button
                      type="button"
                      onClick={() => setProfileNominee(null)}
                      aria-label="Fermer"
                      className="cursor-pointer rounded-full border border-black/15 p-1.5"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-bold">{profileNominee.name}</h3>
                  {profileNominee.country && (
                    <p className="mt-1 text-xs text-[#5A554C]">{profileNominee.country}</p>
                  )}
                  <p className="mt-4 text-sm leading-relaxed text-[#26231F]">
                    {profileNominee.bio || 'Profil officiel sélectionné pour cette édition.'}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-black/10 pt-5">
                  <button
                    type="button"
                    disabled={!edition?.votingOpen}
                    onClick={() => {
                      const target = profileNominee;
                      setProfileNominee(null);
                      openVoteModal(target);
                    }}
                    className="cursor-pointer rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808]"
                  >
                    Voter pour ce profil
                  </button>
                  <button
                    type="button"
                    onClick={() => shareNominee(profileNominee)}
                    className="cursor-pointer rounded-full border border-black/15 px-5 py-3 text-xs font-semibold"
                  >
                    Partager
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Secure Vote Checkout Modal */}
      {voteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#FCFBF8] p-8 text-[#080808]">
            <div className="flex items-start justify-between border-b border-black/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                  Soutien officiel
                </p>
                <h3 className="font-display mt-1 text-2xl font-bold">{voteTarget.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setVoteTarget(null)}
                aria-label="Fermer"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/15"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {voteReceipt ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl bg-[#080808] p-6 text-center text-[#FCFBF8]">
                  <p className="text-xs uppercase tracking-wider text-[#C6A15B]">
                    Référence de transaction unique
                  </p>
                  <p className="font-display mt-1 text-xl font-bold tabular-nums">
                    {voteReceipt.transactionRef}
                  </p>
                  <p className="mt-2 text-sm text-[#E2C27A] tabular-nums">
                    {voteReceipt.quantity} vote(s) · {voteReceipt.totalAmountFcfa.toLocaleString('fr-FR')} FCFA
                  </p>
                </div>
                <p className="rounded-xl border border-[#C6A15B]/40 bg-[#F5F2EA] p-4 text-xs leading-relaxed text-[#26231F]">
                  {voteReceipt.message}
                </p>
                <button
                  type="button"
                  onClick={() => setVoteTarget(null)}
                  className="w-full cursor-pointer rounded-full bg-[#080808] px-6 py-3 text-xs font-semibold text-[#FCFBF8]"
                >
                  Fermer
                </button>
              </div>
            ) : (
              <form onSubmit={handleVoteSubmit} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                    Nombre de votes ({unitPrice} FCFA / vote)
                  </label>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {[1, 5, 10, 25, 50].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setQuantity(preset)}
                        className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tabular-nums ${
                          quantity === preset
                            ? 'bg-[#080808] text-[#FCFBF8]'
                            : 'border border-black/15 bg-white'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Math.min(500, Number(e.target.value))))}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm tabular-nums"
                  />
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-[#080808] px-5 py-4 text-[#FCFBF8]">
                  <span className="text-xs uppercase tracking-wider text-[#A8A39A]">
                    Montant total calculé
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#E2C27A] tabular-nums">
                    {(quantity * unitPrice).toLocaleString('fr-FR')} FCFA
                  </span>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                    Moyen de paiement
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                  >
                    <option value="mobile_money">Mobile Money (Agrégateur)</option>
                    <option value="orange_money">Orange Money</option>
                    <option value="mtn_money">MTN Mobile Money</option>
                    <option value="wave">Wave</option>
                    <option value="card_gateway">Carte Bancaire</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                    Numéro de téléphone du payeur *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+225..."
                    value={voterPhone}
                    onChange={(e) => setVoterPhone(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                    E-mail pour reçu (optionnel)
                  </label>
                  <input
                    type="email"
                    value={voterEmail}
                    onChange={(e) => setVoterEmail(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                  />
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#C6A15B] px-6 py-4 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A] disabled:opacity-50"
                >
                  {submitting ? 'Enregistrement sécurisé...' : 'Initier la transaction de vote'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export function ContactPage() {
  const { data } = usePlatform();
  const settings = data?.settings;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [websiteHp, setWebsiteHp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, subject, message, website_hp: websiteHp }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Erreur envoi message.');
      setSent(true);
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Relations & Secrétariat"
        title="Contactez-nous"
        description="Une question sur les candidatures, la billetterie, la presse ou un partenariat officiel ? Écrivez directement à l’équipe."
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl bg-[#080808] p-8 text-[#FCFBF8] sm:p-10">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C6A15B]">
                  Coordonnées officielles
                </p>
                <div className="mt-6 space-y-5 text-sm text-[#A8A39A]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>{settings?.contactAddress}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>{settings?.contactPhone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>WhatsApp : {settings?.contactWhatsapp}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <span>{settings?.contactEmail}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              {sent ? (
                <div className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-10 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#8E6B32]" />
                  <h2 className="font-display mt-4 text-2xl font-bold">Message envoyé</h2>
                  <p className="mt-2 text-sm text-[#5A554C]">
                    L’équipe Africa Fashion Awards vous répondra dans les meilleurs délais.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 cursor-pointer rounded-full bg-[#080808] px-6 py-3 text-xs font-semibold text-[#FCFBF8]"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 sm:p-10"
                >
                  <input
                    type="text"
                    name="website_hp"
                    value={websiteHp}
                    onChange={(e) => setWebsiteHp(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Adresse e-mail *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Objet *
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Message *
                    </label>
                    <textarea
                      required
                      minLength={10}
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  {errorMsg && (
                    <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs text-red-800">
                      {errorMsg}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-full bg-[#C6A15B] px-7 py-4 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A] disabled:opacity-50"
                  >
                    {submitting ? 'Envoi en cours...' : 'Transmettre le message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  const { navigate } = usePlatform();
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#080808] px-6 pt-24 text-center text-[#FCFBF8]">
      <div>
        <p className="font-display text-6xl font-extrabold text-[#C6A15B] tabular-nums">404</p>
        <h1 className="font-display mt-4 text-3xl font-bold">Page introuvable</h1>
        <p className="mt-3 text-sm text-[#A8A39A]">
          La rubrique demandée n’existe pas ou a été déplacée vers la nouvelle architecture.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mt-8 cursor-pointer rounded-full bg-[#C6A15B] px-7 py-3 text-xs font-semibold text-[#080808]"
        >
          Retour à l’accueil
        </button>
      </div>
    </section>
  );
}
