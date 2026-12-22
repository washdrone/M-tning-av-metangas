import { IndustryImage } from './IndustryImage'
import Link from 'next/link'
import { Hero } from './Hero'
import { Breadcrumbs } from './Breadcrumbs'
import { CtaBand } from './CtaBand'
import { FaqAccordion } from './FaqAccordion'
import { JsonLd } from './JsonLd'
import { ORG_REF, SITE_URL, OG_IMAGE } from '@/site-config'
import type { Metadata } from 'next'

export interface BuyerContent {
  path: string
  title: string
  description: string
  intro: string
  cta?: string
  interest?: string
  updated?: string
  sections: { id?: string; heading: string; paragraphs: string[]; items?: string[]; table?: { caption: string; head: string[]; rows: string[][] }; links?: { href: string; label: string }[] }[]
  faq?: { question: string; answer: string }[]
  related: { href: string; title: string; description: string }[]
  sources?: { href: string; title: string }[]
  service?: boolean
  image?: string
  faqHeading?: string
  facts?: [string, string][] | string[][]
}

export function buyerMetadata(page: BuyerContent): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: { title: `${page.title} | EcoDrone`, description: page.description, url: page.path, images: [OG_IMAGE] },
  }
}

export function BuyerPage({ page }: { page: BuyerContent }) {
  const contact = page.interest ? `/kontakt?behov=${encodeURIComponent(page.interest)}` : '/kontakt'
  const parent = page.path.startsWith('/tjanster/') ? { name: 'Tjänster', href: '/tjanster' }
    : page.path.startsWith('/branscher/') ? { name: 'Branscher', href: '/branscher' }
    : page.path.startsWith('/compliance/') ? { name: 'Regelverk', href: '/compliance' }
    : page.path.startsWith('/omraden/') ? { name: 'Hela Sverige', href: '/omraden' }
    : page.path.startsWith('/fakta/') ? { name: 'Kunskapsbank', href: '/blogg' } : null
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': page.service ? 'Service' : 'WebPage', name: page.title, description: page.description, url: `${SITE_URL}${page.path}`, ...(page.service ? { provider: ORG_REF, areaServed: { '@type': 'Country', name: 'Sweden' } } : {}) }} />
    <Breadcrumbs items={[{ name: 'Hem', href: '/' }, ...(parent ? [parent] : []), { name: page.title, href: page.path }]} />
    <Hero title={page.title} subtitle={page.intro} ctaText={page.cta || 'Begär mätupplägg'} ctaHref={contact} secondaryCtaText={page.path === "/tjanster/leveranser" ? "Förstå mätmetoden" : "Se vad ni får efter mätningen"} secondaryCtaHref={page.path === "/tjanster/leveranser" ? "/tjanster/metodik" : "/tjanster/leveranser"} />
    <IndustryImage path={page.image || ({ "/tjanster/metanmatning": "/branscher/deponier", "/tjanster/metanmatning-dronare": "/branscher/deponier", "/tjanster/ldar-inspektion": "/branscher/biogas", "/tjanster/leveranser": "/branscher/olja-gas" } as Record<string, string>)[page.path] || page.path} />
    {page.facts && <section className="pt-10"><div className="container-narrow"><h2 className="text-xl">Snabbfakta</h2><dl className="mt-4 text-sm sm:text-base">{page.facts.map(([k, v]) => <div key={k} className="border-b border-slate-200 py-3 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-4"><dt className="font-semibold text-slate-900">{k}</dt><dd className="text-slate-700">{v}</dd></div>)}</dl></div></section>}
    {page.sections.map((section, i) => <section key={section.heading} id={section.id} className={`section-padding ${i % 2 === 0 ? 'section-muted' : ''}`}>
      <div className="container-narrow">
        <h2 className="text-2xl sm:text-3xl">{section.heading}</h2>
        <div className="prose-width space-y-4 mt-5 text-slate-700 leading-relaxed">
          {section.paragraphs.map(p => <p key={p}>{p}</p>)}
        </div>
        {section.items && <ul className="mt-7 grid gap-4 sm:grid-cols-2">{section.items.map(item => <li key={item} className="card-surface p-5 text-slate-700 leading-relaxed">{item}</li>)}</ul>}
        {section.table && <div className="my-7 overflow-x-auto"><table className="w-full text-left text-sm text-slate-700"><caption className="mb-3 text-left text-sm text-slate-600">{section.table.caption}</caption><thead><tr>{section.table.head.map(h => <th key={h} scope="col" className="border-b border-slate-300 py-2 pr-4 font-semibold text-slate-900">{h}</th>)}</tr></thead><tbody>{section.table.rows.map(r => <tr key={r[0]}>{r.map((c, n) => n === 0 ? <th key={n} scope="row" className="border-b border-slate-200 py-2 pr-4 font-medium">{c}</th> : <td key={n} className="border-b border-slate-200 py-2 pr-4">{c}</td>)}</tr>)}</tbody></table></div>}
        {section.links && <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">{section.links.map(l => <Link key={l.href} href={l.href} className="text-teal-800 underline underline-offset-4">{l.label}</Link>)}</p>}
      </div>
    </section>)}
    {!!page.faq?.length && <FaqAccordion items={page.faq} heading={page.faqHeading || "Frågor inför beställning"} />}
    {!!page.sources?.length && <section className="section-padding"><div className="container-narrow">
      <h2 className="text-xl">Källor och vidare läsning</h2>
      <p className="mt-3 text-sm text-slate-600">Text uppdaterad {page.updated || '10 september 2026'}.{/^\/(omraden|fakta)/.test(page.path) ? '' : ' Kontrollera tillämplig regelversion och ert rapporteringsår inför beställning.'}</p>
      <ul className="mt-4 space-y-3">{page.sources.map(source => <li key={source.href}><a href={source.href} className="text-teal-800 underline underline-offset-4">{source.title}</a></li>)}</ul>
    </div></section>}
    <section className="section-padding section-muted"><div className="container-narrow">
      <h2 className="text-2xl">Välj nästa steg</h2>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">{page.related.map(item => <Link href={item.href} key={item.href} className="card-surface p-6"><h3 className="text-lg text-teal-800">{item.title} →</h3><p className="mt-2 text-sm text-slate-700">{item.description}</p></Link>)}</div>
    </div></section>
    <CtaBand heading="Vilken fråga behöver er mätning besvara?" description="Skriv var anläggningen ligger och vad ni vill veta. Vi föreslår metod och återkommer med ett upplägg." ctaText={page.cta || 'Begär mätupplägg'} ctaHref={contact} />
  </>
}
