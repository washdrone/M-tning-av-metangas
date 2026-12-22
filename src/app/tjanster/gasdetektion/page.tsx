import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'
import { ProcessSteps } from '@/components/ProcessSteps'
import { DeliverablesList } from '@/components/DeliverablesList'
import { FaqAccordion } from '@/components/FaqAccordion'
import { CtaBand } from '@/components/CtaBand'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { JsonLd } from '@/components/JsonLd'
import { RelatedContent } from '@/components/RelatedContent'
import Link from 'next/link'
import { ORG_REF, OG_IMAGE } from '@/site-config'

export const metadata: Metadata = {
  title: 'Gasmätning med drönare: VOC, H₂S och NH₃',
  description:
    'Gasmätning med drönare av VOC, svavelväte, ammoniak, CO, SO₂ och NO₂. Se vilken metod som passar varje gas och när vi mäter från marken.',
  alternates: { canonical: '/tjanster/gasdetektion' },
  openGraph: {
    images: [OG_IMAGE],
    title: 'Gasmätning med drönare: VOC, H₂S och NH₃ | EcoDrone',
    description:
      'Drönarbaserad gasdetektion av VOC, svavelväte, ammoniak och andra industriella gaser. Effektiv screening utan driftstopp.',
    url: '/tjanster/gasdetektion',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Gasmätning med drönare',
  provider: ORG_REF,
  description:
    'Drönarbaserad gasdetektion för screening och kartläggning av VOC, H₂S, NH₃ och andra industriella gaser vid anläggningar och miljöobjekt.',
  areaServed: { '@type': 'Country', name: 'Sweden' },
  serviceType: 'Gasdetektion',
}

const steps = [
  {
    title: 'Behovsanalys',
    description:
      'Vi identifierar vilka gaser ni behöver detektera, definierar mätområdet och väljer rätt sensoruppsättning. Eventuella riskzoner och säkerhetskrav beaktas.',
  },
  {
    title: 'Sensorförberedelse',
    description:
      'Sensorer konfigureras för de aktuella gaserna och kalibreras. PID-detektorer för VOC, elektrokemiska sensorer för H₂S och NH₃, samt NDIR för CO₂ och CH₄.',
  },
  {
    title: 'Screening-flygning',
    description:
      'Drönaren flyger systematiskt över mätområdet med kontinuerlig gasregistrering. GPS-kopplad data ger spatial kartläggning av gaskoncentrationer.',
  },
  {
    title: 'Hotspot-identifiering',
    description:
      'Områden med förhöjda nivåer identifieras och markeras. Vid behov utförs detaljmätning med tätare flyglinjer för att avgränsa källorna.',
  },
  {
    title: 'Rapportering',
    description:
      'Komplett rapport med koncentrationskartor, hotspot-lista och rekommendationer. Data levereras i format som passar ert HSE-system och GIS.',
  },
]

const deliverables = [
  {
    title: 'Gaskoncentrationskartor',
    description:
      'Georefererade kartor med färgkodade gashalter per detekterad gas. Visar spatial fördelning och identifierar områden med förhöjda koncentrationer.',
  },
  {
    title: 'Hotspot-rapport',
    description:
      'Lista över identifierade hotspots med koordinater, uppmätta nivåer, bedömd källa och rekommenderad åtgärd. Prioriterad efter risk och nivå.',
  },
  {
    title: 'Trendanalys (vid återkommande mätning)',
    description:
      'Jämförelse med tidigare mätresultat som visar hur gaskoncentrationer och hotspots har förändrats över tid. Underlag för effektuppföljning.',
  },
  {
    title: 'Detektionsrapport',
    description:
      'Sammanfattande rapport med metodik, sensorspecifikationer, detektionsgränser, resultat och begränsningar. Redo för HSE-system och tillsyn.',
  },
  {
    title: 'Digitala kartlager',
    description:
      'GeoJSON/KML-filer för integration i ert GIS-system. Möjliggör overlay med egna datalager och jämförelse mellan mättillfällen.',
  },
]

const faqItems = [
  {
    question: 'Vilka gaser kan ni detektera med drönare?',
    answer:
      'Vi detekterar en bred uppsättning gaser: VOC (flyktiga organiska föreningar som bensen, toluen, xylen), H₂S (svavelväte), NH₃ (ammoniak), CO (kolmonoxid), SO₂ (svaveldioxid), NO₂ (kvävedioxid), CH₄ (metan) och CO₂ (koldioxid). Sensoruppsättningen anpassas efter era specifika behov och de gaser som är relevanta för er verksamhet.',
  },
  {
    question: 'Vad är skillnaden mellan gasdetektion och gasmätning?',
    answer:
      'Gasdetektion fokuserar på att identifiera var gaser finns i förhöjda koncentrationer och flagga riskområden. Det är en screening-metod som täcker stora ytor snabbt. Gasmätning innefattar dessutom högre precision i koncentrationsbestämning och eventuell kvantifiering av emissionsflöden. Vi erbjuder båda nivåerna beroende på era krav och frågeställningar.',
  },
  {
    question: 'Hur snabbt kan ni rycka ut vid akuta behov?',
    answer:
      'Vid akuta situationer som misstänkta gasläckage, miljöincidenter eller olyckor strävar vi efter snabb mobilisering. Vi kan anpassa sensoruppsättningen efter den misstänkta gasen. Kontakta oss direkt så planerar vi insatsen.',
  },
  {
    question: 'Kan gasdetektion med drönare ersätta personburen gasmätare?',
    answer:
      'Drönarbaserad gasdetektion är ett kraftfullt komplement till personburna gasmätare. Drönaren excellerar vid snabb screening av stora ytor, inspektion av svårtillgängliga områden och kartläggning utan att exponera personal. Personburna mätare behövs fortfarande för punktmätning, verifiering och arbete i trånga utrymmen. Kombinationen ger det bästa resultatet.',
  },
  {
    question: 'Vilka detektionsgränser har era sensorer?',
    answer:
      'Detektionsgränserna varierar per gas och sensortyp. Den exakta nivån beror på sensor, flygavstånd och omgivningsförhållanden. Vi specificerar alltid de faktiska detektionsgränserna i rapporten för varje gas och mätning.',
  },
]

// FAQ-schemat härleds från de synliga FAQ-frågorna (faqItems) så att
// strukturerad data alltid matchar sidans innehåll – ett krav från Google.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
}


export default function GasdetektionPage() {
  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <Breadcrumbs items={[
        { name: 'Hem', href: '/' },
        { name: 'Tjänster', href: '/tjanster' },
        { name: 'Gasdetektion', href: '/tjanster/gasdetektion' },
      ]} />

      <Hero
        title="Gasmätning med drönare: VOC, H₂S och NH₃"
        subtitle="Bred gasdetektion av VOC, H₂S, NH₃ och andra industriella gaser med drönare. Screena stora ytor och svårtillgängliga områden snabbt och säkert – utan att exponera personal."
        ctaText="Boka gasdetektion"
        ctaHref="/kontakt"
        trustItems={[
          'VOC, H₂S, NH₃, CO, SO₂',
          'PID + elektrokemiska sensorer',
          'Snabb screening av stora ytor',
        ]}
      />

      {/* Introduktion */}
      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl">Bred gasdetektion – snabbt och säkert</h2>
          <p className="mt-5 text-slate-700 leading-relaxed">
            Industriella verksamheter hanterar ofta gaser som kan vara hälsofarliga,
            explosionsbenägna eller miljöskadliga. Traditionell gasdetektion med personburna
            instrument är tidskrävande och begränsad till platser som är fysiskt åtkomliga.
            Dessutom exponeras personal för potentiellt farliga miljöer.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Vår drönarbaserade gasdetektion löser dessa utmaningar. Drönaren flyger med
            kalibrerade gassensorer över stora ytor och svårtillgängliga områden och
            kartlägger gaskoncentrationer utan att personal behöver vistas i riskzoner.
            Resultatet är en heltäckande bild av var gaser finns i förhöjda nivåer – redo
            att använda som underlag för åtgärder, riskbedömning och egenkontroll.
          </p>
        </div>
      </section>

      {/* Gaser vi detekterar */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl">Gaser vi detekterar</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'VOC (flyktiga organiska)',
                desc: 'Bensen, toluen, xylen och andra VOC från industri, kemilager och processventilationer.',
                sensor: 'PID-detektor',
              },
              {
                title: 'H₂S (svavelväte)',
                desc: 'Giftig gas från raffinaderier, reningsverk, pappersmassa och biogasanläggningar.',
                sensor: 'Elektrokemisk',
              },
              {
                title: 'NH₃ (ammoniak)',
                desc: 'Från kylanläggningar, jordbruk, gödselhantering och kemisk industri.',
                sensor: 'Elektrokemisk',
              },
              {
                title: 'CO (kolmonoxid)',
                desc: 'Ofullständig förbränning, industriprocesser och läckor från gasinstallationer.',
                sensor: 'Elektrokemisk',
              },
              {
                title: 'SO₂ (svaveldioxid)',
                desc: 'Förbränning av svavelhaltiga bränslen, metallsmältverk och massa/papper.',
                sensor: 'Elektrokemisk',
              },
              {
                title: 'NO₂ (kvävedioxid)',
                desc: 'Förbränningsprocesser, salpetersyraproduktion och tung trafik.',
                sensor: 'Elektrokemisk',
              },
            ].map((item) => (
              <div key={item.title} className="card-surface p-5">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                <p className="mt-2 text-xs text-slate-600">Sensor: {item.sensor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Metod per gas */}
      <section className="section-padding section-muted"><div className="container-narrow">
        <h2 className="text-2xl font-bold sm:text-3xl">Vilken gas mäts var?</h2>
        <p className="mt-5 text-slate-700 leading-relaxed">Drönaren visar var halten är förhöjd över en yta. På marken kommer vi närmare källan. Vi gör båda, och skriver i rapporten hur varje värde är uppmätt.</p>
        <div className="my-7 overflow-x-auto"><table className="w-full text-left text-sm text-slate-700"><caption className="mb-3 text-left text-sm text-slate-600">Var vi mäter varje gas</caption><thead><tr>{["Gas", "Från drönare", "Från marken"].map(h => <th key={h} scope="col" className="border-b border-slate-300 py-2 pr-4 font-semibold text-slate-900">{h}</th>)}</tr></thead><tbody>{[["VOC", "Tankar, lager, process", "Ventiler och flänsar"], ["Svavelväte (H₂S)", "Bassänger och slam", "Brunnar och byggnader"], ["Ammoniak (NH₃)", "Gödsel, slam, process", "Vid källan"], ["CO, SO₂ och NO₂", "Runt förbränning och process", "Vid källan"], ["Metan", "Stora ytor och tak", "Läckpunkt, brunn och rör"]].map(r => <tr key={r[0]}>{r.map((c, n) => <td key={n} className={`border-b border-slate-200 py-2 pr-4 ${n === 0 ? 'font-medium' : ''}`}>{c}</td>)}</tr>)}</tbody></table></div>
        <p className="flex flex-wrap gap-x-6 gap-y-3"><Link href="/tjanster/metanmatning-dronare" className="text-teal-800 underline underline-offset-4">Metanmätning med drönare</Link><Link href="/tjanster/utslappsmating-dronare" className="text-teal-800 underline underline-offset-4">Utsläppsmätning till luft</Link></p>
      </div></section>

      {/* Tillämpningar */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl">Tillämpningar</h2>
          <ul className="mt-6 space-y-3 text-slate-700">
            {[
              'Screening av industriområden för hälso- och miljöfarliga gaser',
              'Riskbedömning och zonklassificering av explosionsfarliga områden (ATEX)',
              'Kartläggning av luktproblem vid reningsverk, deponier och kompostanläggningar',
              'Incidentutredning – snabb identifiering av utsläppskälla vid gaslarm',
              'Kontroll av markföroreningar – detektion av avgående gaser från förorenad mark',
              'Övervakning vid sanerings- och rivningsarbeten',
              'Egenkontroll enligt miljöbalken – kartlägg emissioner från er verksamhet',
              'Gränsövervakningsprogram – mätning vid anläggningsgräns mot bostadsområden',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fördelar */}
      <section className="section-padding section-muted">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl">Varför gasmätning med drönare?</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              {
                title: 'Ökad arbetssäkerhet',
                desc: 'Ingen personal i riskzoner. Drönaren detekterar gaser på avstånd och kartlägger farliga områden innan personal behöver gå in.',
              },
              {
                title: 'Snabb ytäckning',
                desc: 'Stora industriområden screenas på timmar istället för dagar. Perfekt för periodisk egenkontroll och akuta insatser.',
              },
              {
                title: 'Svårtillgängliga platser',
                desc: 'Drönaren når platser som normalt kräver ställning, lyft eller klätterutrustning. Tankytor, rörbryggor och höga skorstenar.',
              },
              {
                title: 'Georefererade resultat',
                desc: 'Varje mätvärde kopplas till en GPS-position. Resultaten presenteras som kartor som visar exakt var problemen finns.',
              },
            ].map((item) => (
              <div key={item.title} className="card-surface p-5">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teknik */}
      <section className="section-padding">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold sm:text-3xl">Sensorteknik</h2>
          <p className="mt-5 text-slate-700 leading-relaxed">
            Vi använder en kombination av sensortekniker beroende på vilka gaser ni behöver
            detektera. Sensorerna monteras på industriella drönare med stabiliserad flygning
            och lång operativ räckvidd.
          </p>
          <div className="mt-8 space-y-4">
            {[
              {
                bold: 'PID (fotojonisationsdetektor)',
                text: '– för VOC-screening med hög känslighet. Detekterar en bred uppsättning flyktiga organiska föreningar.',
              },
              {
                bold: 'Elektrokemiska sensorer',
                text: '– specifika sensorer för H₂S, NH₃, CO, SO₂ och NO₂. Kompakta, pålitliga och med snabb responstid.',
              },
              {
                bold: 'NDIR (nondispersive infrared)',
                text: '– för CO₂ och CH₄. Stabil och robust teknik med god långtidsrepeterbarhet.',
              },
              {
                bold: 'Multigas-konfiguration',
                text: '– vi kan montera flera sensortyper samtidigt för att detektera flera gaser i samma flygning.',
              },
            ].map((item) => (
              <div key={item.bold} className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 flex-shrink-0 rounded-full bg-teal-700" aria-hidden="true" />
                <span className="text-slate-700">
                  <strong className="text-slate-900">{item.bold}</strong> {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps steps={steps} heading="Så genomför vi gasmätningen" />
      <DeliverablesList items={deliverables} heading="Leveranser" />

      <FaqAccordion items={faqItems} heading="Vanliga frågor om gasmätning" />

      <CtaBand
        heading="Behöver ni kartlägga gasmiljön?"
        description="Kontakta oss för en behovsanalys. Vi identifierar rätt sensoruppsättning och planerar gasdetektionen utifrån era förutsättningar."
        ctaText="Kontakta oss"
        ctaHref="/kontakt"
      />

      <RelatedContent items={[
        { title: 'Växthusgasmätning för industri', href: '/tjanster/vaxthusgasmatning', description: 'Kompletterande tjänst för kvantifiering av CH₄, N₂O och CO₂.' },
        { title: 'Utsläppsmätning vid gruvdrift', href: '/branscher/gruva', description: 'Gasdetektion av VOC, H₂S och NH₃ vid gruvor och tungindustri.' },
        { title: 'Luftkvalitetsmätning', href: '/tjanster/luftkvalitet', description: 'Kartläggning av luftkvalitet i omgivningen kring industrianläggningar.' },
      ]} />
    </>
  )
}
