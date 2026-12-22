import { IndustryImage } from '@/components/IndustryImage'
import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { RelatedContent } from '@/components/RelatedContent'
import { JsonLd } from '@/components/JsonLd'
import { CtaBand } from '@/components/CtaBand'
import { FaqAccordion } from '@/components/FaqAccordion'
import Link from 'next/link'
import { ORG_REF, OG_IMAGE } from '@/site-config'

export const metadata: Metadata = {
  title: 'Lustgasmätning och metanmätning på reningsverk',
  description:
    'Vi mäter lustgas och metan på avloppsreningsverk med drönare och från marken. Se vilka bassänger och slamlager som släpper ut mest.',
  alternates: { canonical: '/branscher/reningsverk' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Lustgasmätning och metanmätning på reningsverk | EcoDrone',
    description: 'Vi mäter lustgas och metan på avloppsreningsverk och visar vilken del som släpper ut mest.',
    url: '/branscher/reningsverk',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Utsläppsmätning för reningsverk',
  provider: ORG_REF,
  description: 'Drönarbaserad mätning av metan- och lustgasutsläpp från avloppsreningsverk. Kartlägg processemissioner och ersätt schabloner.',
  areaServed: { '@type': 'Country', name: 'Sweden' },
  serviceType: 'Emissionsmätning reningsverk',
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Hur mäts lustgas på ett reningsverk?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Drönaren mäter halten över bassänger och processytor och visar var lustgasen är förhöjd. Vill ni veta varför den bildas kan mätningen behöva kompletteras med mätning direkt i processen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Är lustgas en växthusgas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Lustgas värmer klimatet ungefär 265 gånger mer än koldioxid per kilo, räknat över 100 år.',
      },
    },
    {
      '@type': 'Question',
      name: 'Varför behöver reningsverk mäta sina utsläpp av metan och lustgas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Reningsverk släpper ut metan (CH₄) och lustgas (N₂O) som biprodukter av reningsprocessen. Lustgas har ungefär 265 gånger starkare växthuseffekt än koldioxid per kg. Många VA-bolag förlitar sig på grova schabloner – faktiska mätningar visar ofta att utsläppen avviker kraftigt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vilka gaser kan mätas med drönare vid reningsverk?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Metan (CH₄) från slam, rötkammare och förbehandling, och lustgas (N₂O) från de biologiska reningsstegen. Vi mäter även svavelväte och ammoniak.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kan mätningen kopplas till specifika processteg?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Genom att mäta systematiskt med GPS-koppling kan vi knyta mätvärdena till specifika bassänger och processteg – luftningsbassänger, sedimentering, slamhantering och utlopp. Det ger underlag för riktade åtgärder.',
      },
    },
    {
      '@type': 'Question',
      name: 'Vad visar forskningen vid Linköpings universitet om reningsverksutsläpp?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Forskarna mätte metan och lustgas med drönare och fann att utsläppen från många svenska reningsverk kan vara mer än dubbelt så stora som man tidigare trott. Studien är från 2025 och är inte gjord av EcoDrone.',
      },
    },
    {
      '@type': 'Question',
      name: 'Hur påverkas reningsverk av CSRD och kommande klimatkrav?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'VA-bolag som omfattas av CSRD behöver rapportera Scope 1-utsläpp från egna processer, dit metan och lustgas hör. CSRD kräver inte direktmätning, men mätdata kan ge ett säkrare underlag än schabloner.',
      },
    },
    {
      '@type': 'Question',
      name: 'Hur lång tid tar en mätning vid ett reningsverk?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Mätningens längd beror på anläggningens storlek och komplexitet. Kontakta oss för en bedömning av ert specifika uppdrag.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kan resultaten jämföras över tid?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja. Vi levererar digitala kartlager (GeoJSON/KML) som möjliggör jämförelse mellan mättillfällen. Det gör det enkelt att följa upp effekten av processförändringar eller åtgärder över tid.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ersätter drönarmätning stationär mätning vid reningsverk?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nej, drönarbaserad mätning ersätter inte stationär övervakning utan kompletterar den. Drönarmätning ger en detaljerad ögonblicksbild av hela anläggningen och identifierar var de största utsläppen sker, medan stationär mätning ger kontinuerlig data från utvalda punkter.',
      },
    },
  ],
}

export default function ReningsverkPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs items={[
        { name: 'Hem', href: '/' },
        { name: 'Branscher', href: '/branscher' },
        { name: 'Reningsverk', href: '/branscher/reningsverk' },
      ]} />

      <Hero
        title="Lustgasmätning och metanmätning på reningsverk"
        subtitle="EcoDrone mäter lustgas över luftningsbassängerna och metan från slam och rötkammare. Ni ser vilken del av verket som släpper ut mest och får uppmätta värden i stället för schabloner."
        ctaText="Begär offert"
        ctaHref="/kontakt"
        trustItems={['Metan (CH₄)', 'Lustgas (N₂O)', 'Underlag för klimatbokslut']}
      />
      <IndustryImage path="/branscher/reningsverk" />
      <section className="pt-10"><div className="container-narrow"><h2 className="text-xl">Snabbfakta</h2><dl className="mt-4 text-sm sm:text-base">{[["Gör", "Mäter lustgas och metan och visar vilken del som släpper ut mest"], ["Var", "Luftningsbassänger, slamlager, rötkammare och gasledningar"], ["Hur", "Från drönare över bassängerna och från marken vid slam och rör"], ["Ni får", "Karta per processteg och rapport med kalibreringsintyg"], ["Område", "Hela Sverige"]].map(([k, v]) => <div key={k} className="border-b border-slate-200 py-3 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4"><dt className="font-semibold text-slate-900">{k}</dt><dd className="text-slate-700">{v}</dd></div>)}</dl></div></section>

      <section className="section-padding section-muted"><div className="container-narrow">
        <h2 id="metanutslapp" className="text-2xl font-bold sm:text-3xl text-slate-900">Var släpper ett reningsverk ut metan och lustgas?</h2>
        <p className="mt-4 text-slate-700 leading-relaxed">Lustgasen kommer främst från kvävereningen. Metanet kommer från slam, rötkammare och gasledningar. Båda går att mäta i samma besök.</p>
        <div className="my-7 overflow-x-auto"><table className="w-full text-left text-sm text-slate-700"><caption className="mb-3 text-left text-sm text-slate-600">Källor på ett reningsverk</caption><thead><tr>{["Del", "Gas", "Så mäter vi"].map(h => <th key={h} scope="col" className="border-b border-slate-300 py-2 pr-4 font-semibold text-slate-900">{h}</th>)}</tr></thead><tbody>{[["Luftningsbassänger", "Lustgas", "Från drönare över ytan"], ["Slamlager", "Metan och lustgas", "Från drönare och från marken"], ["Rötkammare och gasledningar", "Metan", "Gaskamera, laser och handinstrument"]].map(r => <tr key={r[0]}>{r.map((c, n) => <td key={n} className={`border-b border-slate-200 py-2 pr-4 ${n === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody></table></div>
        <p className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/tjanster/plymmating" className="text-teal-800 underline underline-offset-4">Så räknas utsläppet i kg per timme</Link><Link href="/branscher/biogas" className="text-teal-800 underline underline-offset-4">Läcksökning av rötkammare och gasledningar</Link></p>
      </div></section>

      {/* Varför mäta */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">
            Varför mäta utsläpp från reningsverk?
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Biologisk avloppsrening bildar metan och lustgas som biprodukter. Lustgas (N₂O) har
            ungefär 265 gånger starkare växthuseffekt än koldioxid per kg, vilket gör den till en
            av de mest betydande utsläppskällorna vid reningsverk. Trots det förlitar sig många
            VA-bolag idag på grova schabloner istället för verkliga mätningar – och schablonerna
            kan avvika kraftigt från de faktiska utsläppen.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Drönarmätning ger en detaljerad bild av var utsläppen uppstår i processen. Det är ett
            värdefullt komplement till eventuell stationär mätning och ger er underlag för att
            prioritera åtgärder där de gör störst skillnad.
          </p>
        </div>
      </section>

      {/* Forskning LiU */}
      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">
            Varför räcker inte schabloner?
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Forskare vid Linköpings universitet mätte metan och lustgas från svenska reningsverk med drönare.
            De fann att utsläppen från många verk kan vara mer än dubbelt så stora som man tidigare trott.
            Schablonen bygger bland annat på hur många hushåll som är anslutna, inte på uppmätta värden.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            I forskarnas pilotstudie i Linköping stod slamlager och kväverening för över 90 procent av
            utsläppen. Det är därför vi mäter just där.{' '}
            <a className="text-teal-800 underline underline-offset-4" href="https://liu.se/nyhet/dronare-avslojar-ovantat-hoga-utslapp-fran-reningsverk">LiU, 30 oktober 2025</a>{' '}och{' '}
            <a className="text-teal-800 underline underline-offset-4" href="https://liu.se/forskning/ovantade-vaxthusgasutslapp-fran-avloppsrening">LiU:s projektsida</a>
          </p>
        </div>
      </section>

      {/* Vad vi mäter */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">Vad vi mäter</h2>
          <div className="mt-8 space-y-4">
            {[
              { bold: 'Metan (CH₄)', text: '– från slamhantering, förprocesser och eventuella biogasläckor i rötkammare och gasledningar.' },
              { bold: 'Lustgas (N₂O)', text: '– framför allt från biologiska reningssteg som nitrifikation/denitrifikation.' },
              { bold: 'Rumslig koppling', text: '– mätdata knyts till specifika bassänger och processzoner via GPS-koppling.' },
              { bold: 'Processanalys', text: '– identifiering av vilka processteg som bidrar mest till de totala utsläppen.' },
            ].map((item) => (
              <div key={item.bold} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
                <span className="text-slate-700"><strong className="text-slate-900">{item.bold}</strong> {item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">Så går en mätning till</h2>
          <div className="mt-8 space-y-8">
            {[
              { step: '1', title: 'Processgenomgång', desc: 'Vi går igenom er anläggning och identifierar var utsläppen troligen uppstår – luftningsbassänger, sedimentering, slamhantering, rötkammare och utlopp.' },
              { step: '2', title: 'Mätning', desc: 'Drönaren flyger över processytorna och mäter metan- och/eller lustgashalter med GPS-koppling, så varje mätvärde kopplas till rätt plats och processzon.' },
              { step: '3', title: 'Databearbetning', desc: 'Mätdata kopplas till era processzoner. Vi analyserar var utsläppen är störst, kvalitetssäkrar resultaten och dokumenterar mätosäkerheten.' },
              { step: '4', title: 'Leverans', desc: 'Ni får en utsläppskarta, processanalys som visar vilka steg som bidrar mest, och en sammanfattande rapport med konkreta rekommendationer.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-slate-900">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-slate-700 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leverabler */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">Vad ni får levererat</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              { title: 'Utsläppskarta', desc: 'GPS-kopplad karta som visar gashalter knutna till era processzoner och bassänger – tydlig och direkt användbar.' },
              { title: 'Processanalys', desc: 'Analys av vilka processteg som bidrar mest till utsläppen – så att ni vet var åtgärder ger störst effekt.' },
              { title: 'Mätrapport', desc: 'Rapport med metod, resultat och mätosäkerhet – redo att använda i ert klimatbokslut och för tillsynsmyndigheter.' },
              { title: 'Digitala kartlager', desc: 'GeoJSON/KML för integration i ert GIS eller driftsystem. Möjliggör jämförelse mellan mättillfällen.' },
            ].map((item) => (
              <div key={item.title} className="card-surface p-5">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schabloner vs mätning */}
      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">
            Gå från schabloner till faktiska mätvärden
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Genom att veta vilka processteg som genererar mest utsläpp kan ni rikta insatserna dit
            de gör mest nytta: justera luftning, ändra slamålder, optimera kväverening eller
            förbättra täckning av slamhantering. Resultatet blir ett lägre klimatavtryck, bättre
            data i ert klimatbokslut – och ofta bättre processekonomi.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Med CSRD och skärpta klimatmål behöver VA-bolag allt mer detaljerad utsläppsdata.
            Drönarmätning kan ge er mätvärden där ni i dag använder osäkra
            schabloner – och hjälpa er att visa att ni aktivt arbetar med
            att minska era klimatutsläpp.
          </p>
        </div>
      </section>

      {/* EgMet */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">Är ert reningsverk med i EgMet?</h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            EgMet (Egenkontroll metanemissioner) gäller även avloppsreningsverk med biogasproduktion. Systemet drivs av
            Avfall Sverige och Svenskt Vatten. Hela anläggningen läcksöks minst en gång per år, och utsläppen mäts
            minst vart tredje år av en oberoende mätkonsult.
          </p>
          <div className="mt-6 flex flex-wrap gap-6">
            <Link href="/branscher/biogas#egmet" className="text-teal-800 underline underline-offset-4">Se vad EgMet kräver</Link>
            <a href="https://www.avfallsverige.se/media/1lknc1xy/egmet-systembeskrivning-2025_final.pdf" className="text-teal-800 underline underline-offset-4">Källa: EgMets systembeskrivning 2025 (PDF)</a>
          </div>
        </div>
      </section>

      {/* VA-branschens utmaningar */}
      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl text-slate-900">
            VA-branschens klimatutmaning
          </h2>
          <p className="mt-4 text-slate-700 leading-relaxed">
            Svenskt Vatten har satt ambitiösa klimatmål för VA-branschen. För att nå dessa mål behöver
            varje reningsverk förstå sin egen utsläppsprofil. Det kräver mätdata – inte antaganden.
            Drönarbaserad mätning ger VA-bolag det verktyg de behöver för att kartlägga, prioritera
            och följa upp sina klimatutsläpp på ett kostnadseffektivt sätt.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Kontakta oss för att diskutera hur en mätning kan se ut för just ert reningsverk.
          </p>
        </div>
      </section>

      <FaqAccordion
        items={faqSchema.mainEntity.map(q => ({ question: q.name, answer: q.acceptedAnswer.text }))}
        heading="Vanliga frågor om mätning vid reningsverk"
      />

      <CtaBand
        heading="Vill ni kartlägga utsläppen från ert reningsverk?"
        description="Boka en genomgång så planerar vi en mätning anpassad efter er anläggning och era frågeställningar."
        ctaText="Kontakta oss"
        ctaHref="/kontakt"
      />

      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 id="lustgas" className="text-2xl font-bold sm:text-3xl">Vilken miljöpåverkan har lustgas?</h2>
          <p className="mt-5 text-slate-700 leading-relaxed">
            Stor. Ett kilo lustgas värmer klimatet ungefär lika mycket som nästan 300 kilo koldioxid och gasen
            stannar i atmosfären i över hundra år, enligt Naturvårdsverket. I ett reningsverk bildas den när kväve
            renas bort. Fyra svenska reningsverk fick i juni 2026 stöd från Klimatklivet för att mäta sin lustgas.
          </p>
          <p className="mt-4"><a className="text-teal-800 underline underline-offset-4" href="https://www.naturvardsverket.se/om-oss/aktuellt/nyheter-och-pressmeddelanden/2026/juni/sveriges-tre-storsta-reningsverk-satsar-ska-minska-klimatutslappen-med-50-procent2/">Källa: Naturvårdsverket, juni 2026</a></p>
        </div>
      </section>
      <RelatedContent items={[
        { title: 'Växthusgasmätning för industri', href: '/tjanster/vaxthusgasmatning', description: 'Mätning av metan, lustgas och koldioxid – de gaser som dominerar reningsverkens utsläppsprofil.' },
        { title: 'Metanmätning med TDLAS-sensor', href: '/tjanster/metanmatning', description: 'Kvantitativ metanmätning vid slamhantering, rötkammare och processbassänger.' },
        { title: 'CSRD & Scope 1 – välj mätunderlag', href: '/compliance/csrd', description: 'Ersätt osäkra schabloner med faktiska mätvärden för er hållbarhetsrapportering.' },
        { title: 'SMP-rapportering till Naturvårdsverket', href: '/compliance/miljorapportering', description: 'Mätdata för miljörapportering – konsekvent med CSRD och tillsynskrav.' },
      ]} />
    </>
  )
}
