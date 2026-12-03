import { ADVANTAGES, AUDACE_PILLARS, EVENT, IMPACTS, PROCESS_STEPS } from '../data/content'
import { usePlatform } from '../context/PlatformContext'
import { Eyebrow } from '../components/EditorialUI'

const HONORED = ['Stylistes', 'Mannequins', 'Photographes', 'Maquilleurs', 'Influenceurs']

const GOALS = [
  'Valoriser la créativité des stylistes.',
  'Générer du contenu viral efficace.',
  'Créer un moment mémorable.',
  'Attirer l’attention des médias.',
]

export function EditionCopy() {
  const { navigate } = usePlatform()

  return (
    <section id="evenement" className="bg-[#F5F2EA] py-20 text-[#080808]">
      <div className="wrap">
        <Eyebrow>Thématique 2026</Eyebrow>
        <h2 className="font-display mt-4 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-semibold">
          <span className="font-serif text-[#73572A]">{EVENT.theme}</span>
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#4A463F]">
          AUDACE est l’expression de la liberté créative, du courage esthétique et de la capacité à surprendre.
          Cette année, le tapis rouge sera une scène où l’originalité, l’excès maîtrisé et l’affirmation de soi
          prendront vie. Nous voulons que chaque création soit une déclaration forte, un geste qui ose bousculer
          les codes établis.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4A463F]">
          Créés par <strong>{EVENT.founder}</strong>, produits par {EVENT.organizer}. {EVENT.edition}, le{' '}
          {EVENT.date}, à {EVENT.venue}.
        </p>

        <ul className="mt-8 flex flex-wrap gap-2">
          {HONORED.map((role) => (
            <li key={role} className="rounded-full border border-[#080808]/10 bg-[#FCFBF8] px-4 py-2 text-sm">
              {role}
            </li>
          ))}
        </ul>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {AUDACE_PILLARS.map((pillar, index) => (
            <article key={pillar.title} className="rounded-3xl border border-[#080808]/10 bg-[#FCFBF8] p-8">
              <p className="text-sm font-medium tracking-[0.14em] text-[#73572A]">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="font-display mt-3 text-2xl font-semibold">{pillar.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-[#4A463F]">{pillar.description}</p>
            </article>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {GOALS.map((goal) => (
            <li key={goal} className="text-base text-[#26231F]">
              {goal}
            </li>
          ))}
        </ul>

        <div id="impact" className="mt-20">
          <Eyebrow>Impact</Eyebrow>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {IMPACTS.map((impact) => (
              <article key={impact.title} className="rounded-3xl bg-[#080808] p-8 text-[#FCFBF8]">
                <p className="text-sm text-[#E2C27A]">{impact.icon}</p>
                <h3 className="font-display mt-4 text-2xl font-semibold">{impact.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#A8A39A]">{impact.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div id="parcours" className="mt-20">
          <Eyebrow>Parcours des participants</Eyebrow>
          <ol className="mt-8 border-t border-[#080808]/10">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="grid grid-cols-1 gap-2 border-b border-[#080808]/10 py-6 md:grid-cols-12">
                <span className="font-display text-sm text-[#73572A] md:col-span-1">{step.number}</span>
                <h3 className="font-display text-2xl font-semibold md:col-span-4">{step.title}</h3>
                <p className="text-base leading-relaxed text-[#4A463F] md:col-span-7">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {ADVANTAGES.map((item) => (
            <article key={item.audience} className="rounded-3xl border border-[#080808]/10 bg-[#FCFBF8] p-8">
              <p className="text-sm font-medium tracking-[0.14em] uppercase text-[#73572A]">{item.audience}</p>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-[#26231F]">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('/soutenir')}
            className="h-12 cursor-pointer rounded-full bg-[#C6A15B] px-6 text-sm font-semibold text-[#080808] hover:bg-[#E2C27A]"
          >
            Faire un don
          </button>
          <button
            type="button"
            onClick={() => navigate('/accreditation')}
            className="h-12 cursor-pointer rounded-full border border-[#080808]/15 px-6 text-sm font-semibold"
          >
            Accréditation médias
          </button>
        </div>
      </div>
    </section>
  )
}
