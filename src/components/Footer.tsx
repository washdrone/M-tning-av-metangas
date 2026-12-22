import Link from 'next/link'
import { LogoFull } from './Logo'
import { COMPANY } from '@/site-config'

const tjanstLinks = [
  { name: 'Utsläppsmätning', href: '/tjanster/utslappsmating-dronare' },
  { name: 'Metanmätning', href: '/tjanster/metanmatning' },
  { name: 'Metanmätning med drönare', href: '/tjanster/metanmatning-dronare' },
  { name: 'LDAR och läcksökning', href: '/tjanster/ldar-inspektion' },
  { name: 'OGI-kamera', href: '/tjanster/ogi-kamera' },
  { name: 'Gasmätning', href: '/tjanster/gasdetektion' },
  { name: 'Mätmetodik', href: '/tjanster/metodik' },
  { name: 'Rapporter och leveranser', href: '/tjanster/leveranser' },
]

const branschLinks = [
  { name: 'Deponier & avfall', href: '/branscher/deponier' },
  { name: 'Biogas', href: '/branscher/biogas' },
  { name: 'Reningsverk', href: '/branscher/reningsverk' },
  { name: 'Olja, gas & raffinaderier', href: '/branscher/olja-gas' },
  { name: 'Gruvdrift', href: '/branscher/gruva' },
  { name: 'Hamnar & LNG-terminaler', href: '/branscher/hamnar' },
]

const complianceLinks = [
  { name: 'CSRD & Scope 1', href: '/compliance/csrd' },
  { name: 'EU-metanförordningen', href: '/compliance/eu-metanforordning' },
  { name: 'OGMP 2.0', href: '/compliance/ogmp' },
  { name: 'Miljörapportering (SMP)', href: '/compliance/miljorapportering' },
]

const aboutLinks = [
  { name: 'Om EcoDrone', href: '/om-oss' },
  { name: 'Hela Sverige', href: '/omraden' },
  { name: 'Mätuppdrag', href: '/case' },
  { name: 'Kunskapsbank', href: '/blogg' },
  { name: 'Metodik & kvalitet', href: '/tjanster/metodik' },
  { name: 'Vad kostar metanmätning?', href: '/blogg/vad-kostar-metanmatning-dronare' },
  { name: 'Vanliga frågor', href: '/faq' },
  { name: 'Fakta om metangas', href: '/fakta/metangas' },
  { name: 'Välja mätföretag', href: '/fakta/valja-matforetag' },
  { name: 'Ordlista', href: '/ordlista' },
]

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50" role="contentinfo">
      <div className="container-wide py-12 sm:py-20 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:pb-[calc(5rem+env(safe-area-inset-bottom,0px))]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-10 md:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <LogoFull className="h-9 sm:h-10 w-auto" />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600">
              Vi söker metanläckor och mäter utsläpp på deponier, biogasanläggningar, reningsverk och industri. Från drönare och från marken, i hela Sverige.
            </p>
          </div>

          <div>
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-600">Tjänster</p>
            <ul className="mt-3 sm:mt-4 space-y-2">
              {tjanstLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-600">Branscher</p>
            <ul className="mt-3 sm:mt-4 space-y-2">
              {branschLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-600">Regelverk</p>
            <ul className="mt-3 sm:mt-4 space-y-2">
              {complianceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-600">Om oss</p>
            <ul className="mt-3 sm:mt-4 space-y-2">
              {aboutLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[13px] sm:text-sm text-slate-600 hover:text-slate-900 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.1em] text-slate-600">Kontakt</p>
            <div className="mt-3 sm:mt-4 space-y-2.5 text-sm text-slate-600">
              <p>
                <a href="mailto:info@ecodrone.se" className="hover:text-slate-900 transition-colors">
                  info@ecodrone.se
                </a>
              </p>
              <div className="pt-2">
                <Link href="/kontakt" className="btn-primary btn-sm">
                  Begär mätupplägg
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-xs text-slate-600">&copy; {new Date().getFullYear()} EcoDrone. Alla rättigheter förbehållna.{COMPANY && ` ${COMPANY.legalName}, org.nr ${COMPANY.orgNr}, säte ${COMPANY.seat}.`}</p>
          <Link href="/integritetspolicy" className="text-xs text-slate-600 hover:text-slate-700 transition-colors">
            Integritetspolicy
          </Link>
        </div>
      </div>
    </footer>
  )
}
