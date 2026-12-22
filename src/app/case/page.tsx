import { IndustryImage } from '@/components/IndustryImage'
import type { Metadata } from 'next'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CtaBand } from '@/components/CtaBand'
import { JsonLd } from '@/components/JsonLd'
import Link from 'next/link'
import { OG_IMAGE } from '@/site-config'

export const metadata: Metadata = {
  title: 'Exempel på mätuppdrag: deponi, biogas, reningsverk',
  description:
    'Så går tre vanliga mätuppdrag till: metan på deponi, årlig läcksökning på biogasanläggning och lustgas på reningsverk. Fråga, metod och resultat.',
  alternates: { canonical: '/case' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Exempel på mätuppdrag med drönare | EcoDrone',
    description: 'Se hur drönarbaserad mätning kan se ut: deponi-metankartering, biogasläcksökning och mer.',
    url: '/case',
  },
}

const cases = [
  {
    title: 'Metanmätning på en kommunal deponi',
    type: 'Deponi',
    question: 'Var läcker det genom täckningen, och fungerar gassystemet?',
    how: 'Drönaren söker av hela ytan med laser. Vi går över områden med förhöjd halt till fots med handinstrument och mäter metan, koldioxid och syre i gasbrunnarna.',
    result: 'Driften vet var täckningen ska lagas och vilka brunnar som drar in luft. Samma punkter mäts igen efter lagning.',
    deliverables: ['Karta', 'Läcklista', 'Brunnsvärden', 'Rapport'],
    href: '/branscher/deponier',
  },
  {
    title: 'Årlig läcksökning på en biogasanläggning',
    type: 'Biogas',
    question: 'Är rötkammare, gaslager och uppgradering täta?',
    how: 'Gaskamera och laser från drönare på tak och höga delar. Gaskamera och handinstrument från marken på flänsar, ventiler och kompressorer.',
    result: 'En numrerad läcklista med bild på varje läcka, klar att föra in i egenkontrollen.',
    deliverables: ['Läcklista med bild', 'Karta', 'Rapport'],
    href: '/branscher/biogas',
  },
  {
    title: 'Metan och lustgas på ett reningsverk',
    type: 'Reningsverk',
    question: 'Vilken bassäng och vilket slamlager släpper ut mest?',
    how: 'Drönaren mäter lustgas över luftningsbassängerna och metan över slamlager och rötkammare. Vinden loggas samtidigt.',
    result: 'En jämförelse mellan verkets delar, som visar var en åtgärd gör mest nytta.',
    deliverables: ['Karta per processdel', 'Jämförelse', 'Rapport'],
    href: '/branscher/reningsverk',
  },
]

const caseListSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Exempel på mätuppdrag',
  itemListElement: cases.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title, description: c.question })),
}

export default function CasePage() {
  return (
    <>
      <JsonLd data={caseListSchema} />
      <Breadcrumbs items={[
        { name: 'Hem', href: '/' },
        { name: 'Mätuppdrag', href: '/case' },
      ]} />

      <section className="section-padding">
        <div className="container-narrow">
          <h1 className="text-3xl font-bold sm:text-4xl">Exempel på mätuppdrag</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-700">
            Så lägger vi upp tre vanliga uppdrag. Det är typexempel som visar metod och resultat, inte genomförda kunduppdrag.
          </p>
        </div>
      </section>

      <section className="section-padding section-muted">
        <div className="container-narrow space-y-6">
          {cases.map((c, i) => (
            <article key={i} className="card-surface p-6 sm:p-8">
              <IndustryImage path={c.href} card sizes="(min-width: 1024px) 894px, (min-width: 640px) calc(100vw - 114px), calc(100vw - 90px)" />
              <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
                {c.type}
              </span>
              <h2 className="mt-3 text-xl font-bold text-slate-900">{c.title}</h2>
              <p className="mt-3 text-slate-700 leading-relaxed"><strong>Fråga:</strong> {c.question}</p>
              <p className="mt-3 text-slate-700 leading-relaxed"><strong>Så mäter vi:</strong> {c.how}</p>
              <p className="mt-3 text-slate-700 leading-relaxed"><strong>Resultat:</strong> {c.result}</p>
              <div className="mt-5">
                <p className="text-sm font-medium text-slate-600">Leveranser:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {c.deliverables.map((d) => (
                    <span key={d} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              <Link href={c.href} className="mt-5 inline-flex items-center text-sm font-medium text-teal-800 hover:text-teal-800 transition-colors">
                Läs om branschen →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="container-narrow text-center">
          <p className="text-slate-600">
            Har ni en annan fråga? Skriv vad ni vill veta.{' '}
            <Link href="/kontakt" className="text-teal-800 underline hover:text-teal-800">Kontakta oss</Link> om
            ni vill veta mer om en specifik uppdragstyp.
          </p>
        </div>
      </section>

      <CtaBand
        heading="Vill ni se hur en mätning kan se ut för er?"
        description="Boka en genomgång så diskuterar vi ert behov."
      />
    </>
  )
}
