import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden/jonkoping",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "title": "Metanmätning på deponier och biogas i Jönköpings län",
  "description": "Vi mäter deponigas och söker metanläckor i Jönköping, Vetlanda, Värnamo, Nässjö och övriga länet. Med drönare, till fots och i gasbrunnar.",
  "intro": "Jönköpings län har 20 biogasanläggningar, men de är små: tillsammans gav de 94 GWh under 2025. Här är det lika ofta kommunens gamla deponi som behöver mätas.",
  "image": "/branscher/deponier",
  "sections": [
    {
      "heading": "Kommunala deponier på höglandet",
      "paragraphs": [
        "Flishult i Vetlanda och kommunens anläggning i Jönköping finns i Naturvårdsverkets utsläppsregister. Nässjö kommun har en handlingsplan för att inventera, undersöka och riskklassa sina nedlagda deponier.",
        "I ett sådant arbete är gasmätning ett av underlagen. Den visar vilka deponier som fortfarande ger gas och vilka som kan prioriteras ner."
      ],
      "links": [
        {
          "href": "/fakta/deponigas#ansvar",
          "label": "Vem ansvarar för gamla deponier?"
        }
      ]
    },
    {
      "heading": "Skog, sluttningar och brunnar",
      "paragraphs": [
        "Gamla tippar i länet ligger ofta i skog eller i en slänt. Träd skymmer lasern från luften. Då går vi ytan till fots i ett rutnät och mäter i de gasbrunnar som finns kvar. Drönaren används över öppna delar och för kartan."
      ],
      "links": [
        {
          "href": "/tjanster/metanmatning#utan-dronare",
          "label": "Mätning till fots och i brunnar"
        }
      ]
    },
    {
      "heading": "Torrötning i Jönköping",
      "paragraphs": [
        "Jönköping har en anläggning som rötar matavfall i torr form. Materialet är fast i stället för flytande. Luckor, transportband och kompostering efter rötningen blir då viktigare kontrollpunkter än pumpar och öppna brunnar."
      ]
    },
    {
      "heading": "Små gårdsanläggningar",
      "paragraphs": [
        "På en gård räcker ofta ett kort besök. Vi söker av gastak, säkerhetsventil, motor och rörkopplingar och visar läckorna på plats. Flera gårdar i samma område kan dela på besöket."
      ],
      "links": [
        {
          "href": "/blogg/vad-kostar-metanmatning-dronare",
          "label": "Vad som styr priset"
        }
      ]
    }
  ],
  "faqHeading": "Frågor om uppdrag i Jönköpings län",
  "faq": [
    {
      "question": "Vi har flera nedlagda deponier. Måste alla mätas?",
      "answer": "Nej. Börja med dem som har mest organiskt avfall eller ligger nära hus och ledningar. Resultatet därifrån visar om fler behöver undersökas."
    }
  ],
  "related": [
    {
      "href": "/branscher/deponier",
      "title": "Mätning på deponier",
      "description": "Hitta gasläckor i täckning, brunnar och ledningar."
    },
    {
      "href": "/fakta/deponigas",
      "title": "Fakta om deponier och deponigas",
      "description": "Så bildas gasen och därför kontrolleras den."
    },
    {
      "href": "/branscher/biogas",
      "title": "Läcksökning på biogasanläggningar",
      "description": "Från rötkammare till uppgradering och rötrestlager."
    },
    {
      "href": "/omraden",
      "title": "Vi mäter i hela Sverige",
      "description": "Se län för län var anläggningarna finns."
    }
  ],
  "sources": [
    {"href": "https://nassjo.se/download/18.19a56c5d1a03bce937a3fa/1787726936635/Handlingsplan%20f%C3%B6r%20nedlagda%20deponier.pdf", "title": "Nässjö kommun: handlingsplan för nedlagda deponier"},
    {
      "href": "https://bioenergitidningen.se/biogasproduktionen-okade-med-12-procent-2025/",
      "title": "Bioenergitidningen: anläggningar och produktion per län 2025"
    },
    {
      "href": "https://utslappisiffror.naturvardsverket.se/en/Search/Plant-page/?pid=5070",
      "title": "Utsläpp i siffror: Flishults avfallsanläggning"
    },
    {
      "href": "https://kanadevia-inova.com/wiki/jonkoping-sweden",
      "title": "Kanadevia Inova: torrötning i Jönköping"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
