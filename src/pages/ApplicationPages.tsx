import React, { useMemo, useState } from 'react';
import { CheckCircle2, FileText, Upload } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { PageBanner } from '../components/EditorialUI';

const MAX_FILE_BYTES = 8 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

export function TalentApplicationPage() {
  const { data, navigate } = usePlatform();
  const categories = data?.categories || [];
  const edition = data?.activeEdition;

  const [categoryId, setCategoryId] = useState<string>('');
  const [yearsExperience, setYearsExperience] = useState('2');
  const [specialty, setSpecialty] = useState('');
  const [mediaName, setMediaName] = useState('');
  const [mediaCreationDate, setMediaCreationDate] = useState('');
  const [agencyName, setAgencyName] = useState('');
  const [lastName, setLastName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [nationality, setNationality] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [facebookUrl, setFacebookUrl] = useState('');
  const [tiktokUrl, setTiktokUrl] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [portfolioFile, setPortfolioFile] = useState<File | null>(null);
  const [websiteHp, setWebsiteHp] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceCode: string; status: string } | null>(null);

  const selectedCategory = useMemo(
    () => categories.find((c) => String(c.id) === categoryId) || null,
    [categories, categoryId],
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setErrorMsg(null);
    if (!file) {
      setPortfolioFile(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrorMsg('Format non autorisé. Veuillez choisir un fichier JPG, PNG, WEBP ou PDF.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg('Le fichier dépasse la limite autorisée de 8 Mo.');
      e.target.value = '';
      return;
    }
    setPortfolioFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!selectedCategory) {
      setErrorMsg('Veuillez sélectionner votre catégorie.');
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('categoryId', String(selectedCategory.id));
      formData.append('yearsExperience', yearsExperience);
      formData.append('specialty', specialty);
      formData.append('mediaName', mediaName);
      formData.append('mediaCreationDate', mediaCreationDate);
      formData.append('agencyName', agencyName);
      formData.append('lastName', lastName);
      formData.append('firstName', firstName);
      formData.append('birthDate', birthDate);
      formData.append('nationality', nationality);
      formData.append('phone', phone);
      formData.append('email', email);
      formData.append('description', description);
      formData.append('instagramUrl', instagramUrl);
      formData.append('facebookUrl', facebookUrl);
      formData.append('tiktokUrl', tiktokUrl);
      formData.append('websiteUrl', websiteUrl);
      formData.append('website_hp', websiteHp);
      if (portfolioFile) {
        formData.append('portfolio', portfolioFile);
      }

      const res = await fetch('/api/applications/talent', {
        method: 'POST',
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Échec de l’envoi de la candidature.');
      }
      setReceipt({ referenceCode: json.referenceCode, status: json.status });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Candidatures Officielles"
        title="Inscription des talents"
        description={`Déposez votre dossier officiel pour ${edition?.name || 'l’édition active'}. Chaque candidature est examinée par le comité d’organisation.`}
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          {!edition?.applicationsOpen ? (
            <div className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-10 text-center">
              <h2 className="font-display text-2xl font-bold">
                Les candidatures talents sont actuellement fermées
              </h2>
              <p className="mt-3 text-sm text-[#5A554C]">
                Consultez les nominés publiés ou contactez le secrétariat pour la prochaine édition.
              </p>
              <button
                type="button"
                onClick={() => navigate('/vote')}
                className="mt-6 cursor-pointer rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808]"
              >
                Découvrir les nominés
              </button>
            </div>
          ) : receipt ? (
            <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 bg-[#FCFBF8] p-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#8E6B32]" />
              <h2 className="font-display mt-5 text-3xl font-bold">
                Candidature enregistrée
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A554C]">
                Votre dossier a été transmis à la commission d’étude des Africa Fashion Awards. Conservez précieusement votre numéro de dossier.
              </p>
              <div className="mt-6 rounded-2xl bg-[#080808] p-6 text-[#FCFBF8]">
                <p className="text-xs uppercase tracking-wider text-[#C6A15B]">
                  Référence officielle
                </p>
                <p className="font-display mt-1 text-2xl font-extrabold tracking-wider tabular-nums">
                  {receipt.referenceCode}
                </p>
                <p className="mt-2 text-xs text-[#A8A39A]">Statut initial : Reçue</p>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setDescription('');
                    setPortfolioFile(null);
                  }}
                  className="cursor-pointer rounded-full border border-black/15 px-6 py-3 text-xs font-semibold"
                >
                  Déposer un autre dossier
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="cursor-pointer rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold text-[#080808]"
                >
                  Retour à l’accueil
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <aside className="space-y-6 lg:col-span-4">
                <div className="rounded-3xl bg-[#080808] p-8 text-[#FCFBF8]">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#C6A15B]">
                    Pièces & Conditions
                  </p>
                  <h2 className="font-display mt-3 text-2xl font-bold">
                    Dossier de candidature
                  </h2>
                  <ul className="mt-6 space-y-3 text-sm leading-relaxed text-[#A8A39A]">
                    <li>· Formats acceptés : JPG, PNG, WEBP, PDF.</li>
                    <li>· Taille maximale du portfolio : 8 Mo.</li>
                    <li>· Champs adaptés dynamiquement selon votre catégorie.</li>
                    <li>· Suivi de statut : Reçue, En cours d’étude, Acceptée, Refusée, À compléter.</li>
                  </ul>
                  {edition?.applicationsDeadline && (
                    <p className="mt-6 border-t border-white/10 pt-5 text-xs text-[#E2C27A]">
                      Clôture prévisionnelle : {edition.applicationsDeadline}
                    </p>
                  )}
                </div>

                <div className="rounded-3xl border border-black/10 bg-[#FCFBF8] p-8">
                  <p className="font-display text-lg font-bold">Vous êtes créateur de mode ?</p>
                  <p className="mt-2 text-sm text-[#5A554C]">
                    Pour présenter une collection complète sur le podium officiel, utilisez le formulaire dédié aux défilés.
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/candidature-defile')}
                    className="mt-5 cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#8E6B32] hover:underline"
                  >
                    Accéder à la candidature défilé →
                  </button>
                </div>
              </aside>

              <form
                onSubmit={handleSubmit}
                className="space-y-8 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 sm:p-10 lg:col-span-8"
              >
                {/* Honeypot anti-spam */}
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
                  <h3 className="font-display text-xl font-bold">01. Profil professionnel</h3>
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Catégorie visée *
                      </label>
                      <select
                        required
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808] focus:border-[#C6A15B] focus:outline-none"
                      >
                        <option value="">Sélectionner une catégorie</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Années d’expérience *
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={80}
                        required
                        value={yearsExperience}
                        onChange={(e) => setYearsExperience(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808] focus:border-[#C6A15B] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Type ou spécialité
                      </label>
                      <input
                        type="text"
                        placeholder="Ex. Haute couture, Éditorial, Podium..."
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808] focus:border-[#C6A15B] focus:outline-none"
                      />
                    </div>

                    {selectedCategory?.slug === 'medias-mode' && (
                      <>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                            Nom du média *
                          </label>
                          <input
                            type="text"
                            required
                            value={mediaName}
                            onChange={(e) => setMediaName(e.target.value)}
                            className="w-full rounded-xl border border-[#C6A15B] bg-white px-4 py-3 text-sm text-[#080808] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                            Date de création du média *
                          </label>
                          <input
                            type="date"
                            required
                            value={mediaCreationDate}
                            onChange={(e) => setMediaCreationDate(e.target.value)}
                            className="w-full rounded-xl border border-[#C6A15B] bg-white px-4 py-3 text-sm text-[#080808] focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    {(selectedCategory?.slug === 'agences-de-mannequinat' ||
                      selectedCategory?.slug === 'mannequins') && (
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#8E6B32]">
                          Nom de l’agence {selectedCategory.slug === 'agences-de-mannequinat' ? '*' : '(si applicable)'}
                        </label>
                        <input
                          type="text"
                          required={selectedCategory.slug === 'agences-de-mannequinat'}
                          value={agencyName}
                          onChange={(e) => setAgencyName(e.target.value)}
                          className="w-full rounded-xl border border-[#C6A15B] bg-white px-4 py-3 text-sm text-[#080808] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="border-t border-black/10 pt-8">
                  <h3 className="font-display text-xl font-bold">02. Identité & Coordonnées</h3>
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Nom *
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Prénom *
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Date de naissance *
                      </label>
                      <input
                        type="date"
                        required
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Nationalité *
                      </label>
                      <input
                        type="text"
                        required
                        value={nationality}
                        onChange={(e) => setNationality(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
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
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Description personnelle & parcours *
                      </label>
                      <textarea
                        required
                        minLength={20}
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Présentez votre parcours, réalisations marquantes et démarche artistique..."
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-black/10 pt-8">
                  <h3 className="font-display text-xl font-bold">03. Réseaux & Portfolio</h3>
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Lien Instagram
                      </label>
                      <input
                        type="url"
                        placeholder="https://instagram.com/..."
                        value={instagramUrl}
                        onChange={(e) => setInstagramUrl(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Lien Facebook
                      </label>
                      <input
                        type="url"
                        placeholder="https://facebook.com/..."
                        value={facebookUrl}
                        onChange={(e) => setFacebookUrl(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Lien TikTok
                      </label>
                      <input
                        type="url"
                        placeholder="https://tiktok.com/@..."
                        value={tiktokUrl}
                        onChange={(e) => setTiktokUrl(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Site web officiel
                      </label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#080808]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Portfolio (JPG, PNG, WEBP ou PDF — Max 8 Mo)
                      </label>
                      <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-dashed border-black/25 bg-white px-5 py-4 hover:border-[#C6A15B]">
                        <div className="flex items-center gap-3">
                          {portfolioFile ? (
                            <FileText className="h-5 w-5 text-[#8E6B32]" />
                          ) : (
                            <Upload className="h-5 w-5 text-[#5A554C]" />
                          )}
                          <span className="text-sm text-[#080808]">
                            {portfolioFile
                              ? `${portfolioFile.name} (${(portfolioFile.size / (1024 * 1024)).toFixed(2)} Mo)`
                              : 'Choisir un fichier depuis votre appareil'}
                          </span>
                        </div>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.webp,.pdf"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#080808] px-8 py-4 text-sm font-semibold text-[#FCFBF8] transition-colors hover:bg-[#171717] disabled:opacity-50"
                >
                  {submitting ? 'Envoi sécurisé en cours...' : 'Soumettre ma candidature'}
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function RunwayApplicationPage() {
  const { data, navigate } = usePlatform();
  const edition = data?.activeEdition;

  const [creatorName, setCreatorName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [country, setCountry] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [socialOrWeb, setSocialOrWeb] = useState('');
  const [collectionName, setCollectionName] = useState('');
  const [outfitsCount, setOutfitsCount] = useState('10');
  const [mainStyle, setMainStyle] = useState('');
  const [collectionDescription, setCollectionDescription] = useState('');
  const [previousRunwayVideoUrl, setPreviousRunwayVideoUrl] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [portraitFile, setPortraitFile] = useState<File | null>(null);
  const [confirmedAccuracy, setConfirmedAccuracy] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [websiteHp, setWebsiteHp] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ referenceCode: string } | null>(null);

  const wordCount = useMemo(
    () => collectionDescription.trim().split(/\s+/).filter(Boolean).length,
    [collectionDescription],
  );

  const validateFile = (file: File | null, setter: (f: File | null) => void) => {
    setErrorMsg(null);
    if (!file) {
      setter(null);
      return;
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrorMsg('Format autorisé uniquement : JPG, PNG, WEBP ou PDF.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrorMsg('Chaque fichier ne doit pas dépasser 8 Mo.');
      return;
    }
    setter(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (wordCount < 5 || wordCount > 150) {
      setErrorMsg(`La description de la collection doit contenir entre 5 et 150 mots (${wordCount} actuellement).`);
      return;
    }
    if (!confirmedAccuracy || !acceptedTerms) {
      setErrorMsg('Veuillez confirmer l’exactitude des informations et accepter les conditions.');
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('creatorName', creatorName);
      formData.append('brandName', brandName);
      formData.append('country', country);
      formData.append('phone', phone);
      formData.append('email', email);
      formData.append('socialOrWeb', socialOrWeb);
      formData.append('collectionName', collectionName);
      formData.append('outfitsCount', outfitsCount);
      formData.append('mainStyle', mainStyle);
      formData.append('collectionDescription', collectionDescription);
      formData.append('previousRunwayVideoUrl', previousRunwayVideoUrl);
      formData.append('confirmedAccuracy', String(confirmedAccuracy));
      formData.append('acceptedTerms', String(acceptedTerms));
      formData.append('website_hp', websiteHp);
      if (logoFile) formData.append('logo', logoFile);
      if (portraitFile) formData.append('portrait', portraitFile);

      const res = await fetch('/api/applications/runway', {
        method: 'POST',
        body: formData,
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Erreur lors de la soumission.');
      setReceipt({ referenceCode: json.referenceCode });
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageBanner
        kicker="Podium Officiel"
        title="Candidature défilé"
        description={`Créateurs et maisons de couture : proposez votre collection pour les défilés de ${edition?.name || 'l’édition active'}.`}
      />

      <section className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          {receipt ? (
            <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 bg-[#FCFBF8] p-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#8E6B32]" />
              <h2 className="font-display mt-5 text-3xl font-bold">
                Dossier défilé transmis
              </h2>
              <p className="mt-3 text-sm text-[#5A554C]">
                La direction artistique examinera votre proposition de collection et vous contactera sous peu.
              </p>
              <div className="mt-6 rounded-2xl bg-[#080808] p-6 text-[#FCFBF8]">
                <p className="text-xs uppercase tracking-wider text-[#C6A15B]">Numéro de dossier</p>
                <p className="font-display mt-1 text-2xl font-extrabold tabular-nums">
                  {receipt.referenceCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="mt-8 cursor-pointer rounded-full bg-[#C6A15B] px-7 py-3 text-xs font-semibold text-[#080808]"
              >
                Retour à l’accueil
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-black/10 bg-[#FCFBF8] p-8 sm:p-12"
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

              <div>
                <h2 className="font-display text-2xl font-bold">01. Créateur & Maison</h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Nom complet du créateur ou représentant *
                    </label>
                    <input
                      type="text"
                      required
                      value={creatorName}
                      onChange={(e) => setCreatorName(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Nom de la marque *
                    </label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Pays de résidence *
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
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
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
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Site web ou réseaux sociaux
                    </label>
                    <input
                      type="text"
                      value={socialOrWeb}
                      onChange={(e) => setSocialOrWeb(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 pt-8">
                <h2 className="font-display text-2xl font-bold">02. Proposition de collection</h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Nom de la collection *
                    </label>
                    <input
                      type="text"
                      required
                      value={collectionName}
                      onChange={(e) => setCollectionName(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Nombre de tenues prévues *
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={100}
                      required
                      value={outfitsCount}
                      onChange={(e) => setOutfitsCount(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Style principal *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Haute couture, Prêt-à-porter, Avant-garde..."
                      value={mainStyle}
                      onChange={(e) => setMainStyle(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <div className="mb-1.5 flex items-center justify-between">
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                        Description de la collection (max 150 mots) *
                      </label>
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          wordCount > 150 ? 'text-red-600' : 'text-[#8E6B32]'
                        }`}
                      >
                        {wordCount} / 150 mots
                      </span>
                    </div>
                    <textarea
                      required
                      rows={4}
                      value={collectionDescription}
                      onChange={(e) => setCollectionDescription(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Lien vidéo d’un précédent défilé
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={previousRunwayVideoUrl}
                      onChange={(e) => setPreviousRunwayVideoUrl(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t border-black/10 pt-8">
                <h2 className="font-display text-2xl font-bold">03. Visuels officiels</h2>
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="flex cursor-pointer flex-col gap-2 rounded-2xl border border-dashed border-black/25 bg-white p-5 hover:border-[#C6A15B]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Logo de la marque (JPG, PNG, WEBP, PDF)
                    </span>
                    <span className="text-sm text-[#080808]">
                      {logoFile ? logoFile.name : 'Téléverser le logo'}
                    </span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,.pdf"
                      onChange={(e) => validateFile(e.target.files?.[0] || null, setLogoFile)}
                      className="hidden"
                    />
                  </label>

                  <label className="flex cursor-pointer flex-col gap-2 rounded-2xl border border-dashed border-black/25 bg-white p-5 hover:border-[#C6A15B]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5A554C]">
                      Portrait du créateur ou visuel officiel
                    </span>
                    <span className="text-sm text-[#080808]">
                      {portraitFile ? portraitFile.name : 'Téléverser le portrait'}
                    </span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.webp,.pdf"
                      onChange={(e) => validateFile(e.target.files?.[0] || null, setPortraitFile)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-3 border-t border-black/10 pt-6 text-sm">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={confirmedAccuracy}
                    onChange={(e) => setConfirmedAccuracy(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#C6A15B]"
                  />
                  <span>Je confirme l’exactitude des informations fournies dans ce dossier.</span>
                </label>
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#C6A15B]"
                  />
                  <span>J’accepte les conditions de participation des Africa Fashion Awards.</span>
                </label>
              </div>

              {errorMsg && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full cursor-pointer rounded-full bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#E2C27A] disabled:opacity-50"
              >
                {submitting ? 'Transmission en cours...' : 'Envoyer la candidature défilé'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
