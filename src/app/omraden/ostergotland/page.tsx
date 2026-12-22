import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden/ostergotland",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "title": "Metanmätning i Linköping, Norrköping och Östergötland",
  "description": "Läcksökning och metanmätning för biogas och avfall i Östergötland. Vi mäter i Linköping, Norrköping, Motala, Mjölby och resten av länet.",
  "intro": "Östergötland har gjort biogas sedan 1990-talet. Länet har 23 anläggningar, från en av landets största till små gårdar.",
  "image": "/branscher/biogas",
  "sections": [
    {
      "heading": "Matavfall kräver tät hantering",
      "paragraphs": [
        "I Linköping rötas matavfall från många kommuner. Sådant material börjar brytas ner redan innan det når rötkammaren. Mottagning, blandningstankar och ventilation kan därför släppa ut både metan och lukt.",
        "I EgMets mätningar stod hanteringen av inkommande material för omkring 9 procent av utsläppen vid produktionsanläggningarna."
      ]
    },
    {
      "heading": "Mät före och efter en ombyggnad",
      "paragraphs": [
        "Ett tätt lager för rötrest är en vanlig åtgärd för att få ner utsläppen. Effekten går att visa om samma punkter mäts före och efter, på samma sätt och i liknande väder. Utan en första mätning finns inget att jämföra med."
      ],
      "links": [
        {
          "href": "/tjanster/leveranser",
          "label": "Vad rapporten innehåller"
        }
      ]
    },
    {
      "heading": "Deponin bredvid biogasen",
      "paragraphs": [
        "Vid Gärstad i Linköping finns deponi och avfallshantering på samma område. När flera källor ligger tätt räcker det inte att mäta i luften runt om. Vi mäter då nära varje källa så att utsläppen inte blandas ihop."
      ],
      "links": [
        {
          "href": "/branscher/deponier",
          "label": "Metan från deponier"
        }
      ]
    },
    {
      "heading": "Uppgradering till fordonsgas",
      "paragraphs": [
        "Mycket av gasen i länet blir drivmedel. I uppgraderingen kommer det mesta av utsläppet med restgasen. Vattenskrubbrar låg i genomsnitt på 1,50 procent och kemiska skrubbrar på 0,09 procent i EgMets senaste mätomgång. Vilken teknik ni har styr alltså var det är värt att mäta."
      ]
    }
  ],
  "faqHeading": "Frågor om uppdrag i Östergötland",
  "faq": [
    {
      "question": "Kan mätningen göras medan anläggningen är i drift?",
      "answer": "Ja. Det är oftast en fördel, eftersom resultatet då visar normala förhållanden. Skriv i förfrågan om ni planerar stopp eller underhåll."
    }
  ],
  "related": [
    {
      "href": "/branscher/biogas",
      "title": "Läcksökning på biogasanläggningar",
      "description": "Från rötkammare till uppgradering och rötrestlager."
    },
    {
      "href": "/branscher/biogas#egmet",
      "title": "EgMet och oberoende mätning",
      "description": "Vad systemet kräver och när mätningen görs."
    },
    {
      "href": "/fakta/biogasanlaggningar-sverige",
      "title": "Biogasanläggningar i Sverige",
      "description": "Antal, typer och produktion per län."
    },
    {
      "href": "/omraden",
      "title": "Vi mäter i hela Sverige",
      "description": "Se län för län var anläggningarna finns."
    }
  ],
  "sources": [
    {
      "href": "https://bioenergitidningen.se/biogasproduktionen-okade-med-12-procent-2025/",
      "title": "Bioenergitidningen: anläggningar och produktion per län 2025"
    },
    {
      "href": "https://www.avfallsverige.se/media/py2bceix/statistikrapport-omga-ng-6-2022-2024.pdf",
      "title": "EgMet: mätresultat 2022–2024 (rapport 3:2026)"
    },
    {
      "href": "https://utslappisiffror.naturvardsverket.se/en/Search/Plant-page/?pid=1318",
      "title": "Utsläpp i siffror: Gärstad avfallsanläggning"
    },
    {
      "href": "https://liu.se/nyhet/storsta-biogasanlaggningen-finns-i-linkoping",
      "title": "Linköpings universitet: biogasen i Linköping"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
