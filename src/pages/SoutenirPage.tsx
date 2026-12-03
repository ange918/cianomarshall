import { Mail, Phone } from 'lucide-react'
import { DONATION_TIERS } from '../config/feexpay'
import { CONTACT, SUPPORT_TIERS } from '../data/content'
import { PageBanner } from '../components/EditorialUI'

function formatXOF(n: number) {
  return new Intl.NumberFormat('fr-FR').format(n) + ' FCFA'
}

export function SoutenirPage() {
  const pay = (link: string) => window.open(link, '_blank', 'noopener,noreferrer')
  const suggested = DONATION_TIERS.find((tier) => tier.amount === 50000) ?? DONATION_TIERS[0]

  return (
    <div>
      <PageBanner
        kicker="Appel aux dons et soutien"
        title="Faites un don"
        description="Soutenir financièrement les Africa Fashion Awards, c’est accompagner l’émergence des créateurs et faire rayonner la culture africaine."
      />
      <section id="soutenir" className="bg-[#F5F2EA] py-20 text-[#080808]">
        <div className="wrap">
          <p className="max-w-3xl text-base leading-relaxed text-[#4A463F]">
            Choisissez un montant : vous serez redirigé vers la page de paiement sécurisée FeexPay (Mobile Money ou
            carte), où vous validez avec votre code.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {SUPPORT_TIERS.map((tier) => {
              const price =
                tier.name === 'Don Libre' ? 'Dès 1 000 FCFA' : tier.suggested ? `Suggéré ${formatXOF(tier.suggested)}` : 'Sur devis'
              const label = tier.action === 'email' ? 'Nous écrire' : tier.featured ? 'Devenir mécène' : 'Je donne'
              const onClick = () => {
                if (tier.action === 'email') {
                  window.location.href = CONTACT.emailHref
                  return
                }
                if (tier.suggested && suggested) {
                  pay(suggested.link)
                  return
                }
                document.getElementById('montants')?.scrollIntoView({ behavior: 'smooth' })
              }
              return (
                <article
                  key={tier.name}
                  className={`flex flex-col rounded-3xl p-8 ${
                    tier.featured ? 'bg-[#080808] text-[#FCFBF8]' : 'border border-[#080808]/10 bg-[#FCFBF8]'
                  }`}
                >
                  <p className={`text-sm ${tier.featured ? 'text-[#E2C27A]' : 'text-[#73572A]'}`}>{tier.audience}</p>
                  <h2 className="font-display mt-3 text-3xl font-semibold">{tier.name}</h2>
                  <p className={`mt-4 flex-1 text-base leading-relaxed ${tier.featured ? 'text-[#A8A39A]' : 'text-[#4A463F]'}`}>
                    {tier.description}
                  </p>
                  <p className="font-display mt-6 text-xl font-semibold">{price}</p>
                  <button
                    type="button"
                    onClick={onClick}
                    className={`mt-6 h-12 cursor-pointer rounded-full px-6 text-sm font-semibold ${
                      tier.featured ? 'bg-[#C6A15B] text-[#080808] hover:bg-[#E2C27A]' : 'bg-[#080808] text-[#FCFBF8]'
                    }`}
                  >
                    {label}
                  </button>
                </article>
              )
            })}
          </div>

          <div id="montants" className="mt-12">
            <h3 className="font-display text-2xl font-semibold">Montants</h3>
            <div className="mt-6 flex flex-wrap gap-3">
              {DONATION_TIERS.map((tier) => (
                <button
                  key={tier.amount}
                  type="button"
                  onClick={() => pay(tier.link)}
                  className="h-12 cursor-pointer rounded-full border border-[#080808]/15 bg-[#FCFBF8] px-5 text-sm font-semibold hover:border-[#C6A15B]"
                >
                  {formatXOF(tier.amount)}
                </button>
              ))}
            </div>
            <p className="mt-4 text-sm text-[#73572A]">Paiement sécurisé · FeexPay · XOF</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a href={CONTACT.phoneHref} className="rounded-3xl bg-[#FCFBF8] p-6">
              <Phone className="h-5 w-5 text-[#8E6B32]" aria-hidden="true" />
              <p className="mt-3 text-sm text-[#73572A]">Téléphone · Mobile Money</p>
              <p className="font-display mt-1 text-xl font-semibold">{CONTACT.phone}</p>
            </a>
            <a href={CONTACT.emailHref} className="rounded-3xl bg-[#FCFBF8] p-6">
              <Mail className="h-5 w-5 text-[#8E6B32]" aria-hidden="true" />
              <p className="mt-3 text-sm text-[#73572A]">Partenariats</p>
              <p className="font-display mt-1 text-xl font-semibold">{CONTACT.email}</p>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
