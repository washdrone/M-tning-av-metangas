import { DeliveryFeature } from '@/components/DeliveryFeature'
import { IndustryImage } from '@/components/IndustryImage'
import type { Metadata } from 'next'
import Link from 'next/link'
import { JsonLd } from '@/components/JsonLd'
import { Hero } from '@/components/Hero'
import { CtaBand } from '@/components/CtaBand'
import { SITE_URL, SITE_LOGO_URL, ORG_ID, OG_IMAGE, COMPANY } from '@/site-config'

const title = 'Metanmätning för deponi, biogas och reningsverk'
const description = 'EcoDrone söker metanläckor och kvantifierar utsläpp på deponier, biogasanläggningar, reningsverk och industri. I hela Sverige.'
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/' },
  openGraph: { title: `${title} | EcoDrone`, description, images: [OG_IMAGE], url: '/' },
}
const sectors = [
  { title: 'Deponier', text: 'Läckor i täckning, slänter och brunnar, och utsläppet i kg per timme.', href: '/branscher/deponier' },
  { title: 'Biogasanläggningar', text: 'Årlig läcksökning av rötkammare, gaslager och uppgradering.', href: '/branscher/biogas' },
  { title: 'Reningsverk', text: 'Metan från slam och lustgas från kvävereningen, bassäng för bassäng.', href: '/branscher/reningsverk' },
  { title: 'Olja, gas och industri', text: 'LDAR med gaskamera och laser på flänsar, tankar och rörbryggor.', href: '/branscher/olja-gas' },
]
export default function HomePage() {
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Organization', '@id': ORG_ID, name: 'EcoDrone', url: SITE_URL, logo: SITE_LOGO_URL, description, email: 'info@ecodrone.se', ...(COMPANY ? { legalName: COMPANY.legalName, identifier: COMPANY.orgNr } : {}), areaServed: { '@type': 'Country', name: 'Sweden' } }} />
    <Hero large imagePath="/branscher/deponier" title={title} subtitle="EcoDrone hittar metanläckor och mäter hur mycket som släpps ut. Vi mäter med laser och gaskamera, från drönare och till fots. Ni får karta, läcklista och rapport." ctaText="Begär mätupplägg" secondaryCtaText="Se rapporter och leveranser" secondaryCtaHref="/tjanster/leveranser" trustItems={['Läcksökning och kvantifiering', 'Kalibreringsintyg i rapporten', 'Hela Sverige, med bas i Göteborg']} />
    <section className="section-padding section-muted"><div className="container-wide">
      <h2 className="text-2xl sm:text-3xl">Vad behöver ni få svar på?</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {[
          { title: 'Var läcker det?', text: 'Laser och handinstrument visar var metan läcker ut.', href: '/tjanster/metanmatning', label: 'Metanmätning och kartläggning' },
          { title: 'Är komponenterna täta?', text: 'Gaskameran visar läckan på bild. Ni får en numrerad lista att laga efter.', href: '/tjanster/ldar-inspektion', label: 'LDAR och läcksökning' },
          { title: 'Hur mycket släpps ut?', text: 'Vi beräknar utsläppet i kg/h från uppmätta halter och vinddata när mätförhållandena tillåter det.', href: '/tjanster/plymmating', label: 'Plymmätning och kvantifiering' },
        ].map(item => <Link key={item.href} href={item.href} className="card-surface p-6"><h3 className="text-xl">{item.title}</h3><p className="mt-3 text-slate-700">{item.text}</p><span className="mt-5 block text-teal-800 text-sm">{item.label} →</span></Link>)}
      </div>
    </div></section>
    <section className="section-padding"><div className="container-wide">
      <h2 className="text-2xl sm:text-3xl">Vad kan EcoDrone mäta?</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[
        { title: 'Metan med laser', text: 'Lasersensorn (TDLAS) visar var metanhalten är förhöjd.', href: '/tjanster/metanmatning', label: 'Metanmätning' },
        { title: 'Läckor på bild', text: 'OGI-kameran gör gasläckor synliga, från drönare eller i handen.', href: '/tjanster/ogi-kamera', label: 'OGI-kamera' },
        { title: 'Utsläpp i kg/h', text: 'Vi räknar om mätdata och vind till ett utsläppsflöde.', href: '/tjanster/plymmating', label: 'Plymmätning' },
        { title: 'Fler gaser', text: 'Lustgas, VOC, svavelväte och ammoniak, efter ert behov.', href: '/tjanster/gasdetektion', label: 'Gasdetektion' },
      ].map(item => <Link key={item.href} href={item.href} className="card-surface p-6"><h3 className="text-xl">{item.title}</h3><p className="mt-3 text-sm text-slate-700">{item.text}</p><span className="mt-5 block text-teal-800 text-sm">{item.label} →</span></Link>)}</div>
      <p className="mt-8 max-w-3xl text-slate-700 leading-relaxed">På stora ytor och höga tak använder vi drönare. Nära utrustningen mäter vi till fots med handinstrument och gaskamera, och i gasbrunnar och rör. <Link href="/tjanster/metanmatning-dronare" className="text-teal-800 underline underline-offset-4">Metanmätning med drönare</Link> och <Link href="/tjanster/metanmatning" className="text-teal-800 underline underline-offset-4">alla sätt att mäta metangas</Link></p>
    </div></section>
    <section className="section-padding section-muted"><div className="container-wide">
      <h2 className="text-2xl sm:text-3xl">Mätupplägg för er anläggning</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{sectors.map(item => <Link key={item.href} href={item.href} className="card-surface p-6"><IndustryImage path={item.href} card sizes="(min-width: 1280px) 239px, (min-width: 1024px) calc(25vw - 81px), (min-width: 640px) calc(50vw - 84px), calc(100vw - 90px)" /><h3 className="text-xl">{item.title}</h3><p className="mt-3 text-sm text-slate-700">{item.text}</p><span className="mt-5 block text-teal-800">Se mätupplägg →</span></Link>)}</div>
      <Link className="mt-6 inline-block text-teal-800 underline" href="/branscher">Se samtliga branscher</Link>
    </div></section>
    <section className="section-padding"><div className="container-narrow">
      <h2 className="text-2xl sm:text-3xl">Ett underlag som går att arbeta vidare med</h2>
      <p className="mt-5 max-w-3xl text-slate-700 leading-relaxed">Bestäm leveransen efter vem som ska använda resultatet. Driftteamet kan behöva en karta och en observationslista. Miljöansvariga kan behöva metodbeskrivning och underlag för vidare beräkning. Omfattning och format fastställs i förslaget.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-3">{[
        ['Karta', 'Var mätningen genomfördes och var observationer gjordes, med parameter och enhet.'],
        ['Resultatlista', 'Identifierade punkter eller områden som kan användas för fortsatt kontroll.'],
        ['Rapport', 'Metod, förhållanden, slutsatser och begränsningar – med beräkningar om de ingår.'],
      ].map(([heading,text]) => <div className="card-surface p-6" key={heading}><h3 className="text-lg">{heading}</h3><p className="mt-3 text-sm text-slate-700">{text}</p></div>)}</div>
      <div className="mt-7 flex flex-wrap gap-6"><Link href="/tjanster/leveranser" className="text-teal-800 underline">Läs om leveransens innehåll</Link><Link href="/case" className="text-teal-800 underline">Se mätuppdrag och leveranser</Link></div>
    </div></section>
    <section className="section-padding section-muted"><div className="container-narrow">
      <h2 className="text-2xl sm:text-3xl">Så går en metanmätning till</h2>
      <ol className="mt-8 grid gap-6 sm:grid-cols-3">{[
        ['1. Ni beskriver', 'Var anläggningen ligger och vad ni vill veta. Vi föreslår metod och lämnar offert.'],
        ['2. Vi mäter', 'Först söker vi av hela ytan, ofta med drönare. Därefter går vi över misstänkta punkter från marken.'],
        ['3. Ni åtgärdar', 'Ni får karta, läcklista och rapport. Efter lagning mäter vi samma punkter igen om ni vill.'],
      ].map(([heading,text]) => <li key={heading}><h3 className="text-lg">{heading}</h3><p className="mt-3 text-slate-700">{text}</p></li>)}</ol>
    </div></section>
    <section className="section-padding"><div className="container-narrow">
      <h2 className="text-2xl sm:text-3xl">Läcksökning eller kvantifiering?</h2>
      <p className="mt-5 prose-width text-slate-700 leading-relaxed">Läcksökning visar var gasen kommer ut. Kvantifiering visar hur mycket, i kg per timme. I rapporten står det tydligt vad som är uppmätt och vad som är beräknat.</p>
      <div className="mt-7 flex flex-wrap gap-6"><Link href="/tjanster/metodik" className="text-teal-800 underline">Metod och kvalitet</Link><Link href="/compliance" className="text-teal-800 underline">Regelverk och rapporteringsbehov</Link><Link href="/blogg" className="text-teal-800 underline">Kunskapsbank om utsläppsmätning</Link></div>
    </div></section>
    <section className="section-padding section-muted"><div className="container-narrow">
      <h2 className="text-2xl sm:text-3xl">Var i Sverige mäter ni?</h2>
      <p className="mt-5 prose-width text-slate-700 leading-relaxed">I hela landet. Vi utgår från Göteborg och tar med den utrustning som uppdraget kräver.</p>
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">{[['/omraden/vastra-gotaland','Västra Götaland'],['/omraden/skane','Skåne'],['/omraden/stockholm','Stockholm'],['/omraden/ostergotland','Östergötland'],['/omraden/kalmar','Kalmar län'],['/omraden/jonkoping','Jönköpings län'],['/omraden','Alla län']].map(([href,label]) => <Link key={href} href={href} className="text-teal-800 underline underline-offset-4">{label}</Link>)}</p>
    </div></section>
    <DeliveryFeature />
    <section className="section-padding"><div className="container-narrow">
      <h2 className="text-2xl sm:text-3xl">Bra att veta innan ni beställer</h2>
      <ul className="mt-6 space-y-4">{[
        ['/blogg/vad-kostar-metanmatning-dronare', 'Vad kostar metanmätning? Från 25 000 kr'],
        ['/fakta/valja-matforetag', 'Vem mäter metan i Sverige?'],
        ['/fakta/metangas', 'Är metangas farligt?'],
        ['/fakta/biogasanlaggningar-sverige', 'Hur många biogasanläggningar finns det i Sverige?'],
        ['/blogg/ogi-tdlas-valja-metod', 'Ska ni välja OGI eller TDLAS?'],
        ['/branscher/deponier#fackla', 'Gasfacklan brinner dåligt. Finns det gas kvar i deponin?'],
        ['/branscher/biogas#miljotillstand', 'Kräver ert miljötillstånd läcksökning av metan?'],
        ['/branscher/biogas#egmet', 'Vad kräver EgMet av en biogasanläggning?'],
        ['/branscher/reningsverk', 'Hur mäts metan och lustgas på reningsverk?'],
      ].map(([href, label]) => <li key={href}><Link href={href} className="text-teal-800 underline underline-offset-4">{label}</Link></li>)}</ul>
    </div></section>
    <CtaBand heading="Vilken fråga behöver ni få svar på?" description="Skriv var anläggningen ligger och vad ni vill veta. Vi föreslår metod och återkommer med ett upplägg." />
  </>
}
