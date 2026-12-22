import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden/kalmar",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "title": "Läcksökning av biogas i Kalmar län",
  "description": "Kalmar län ökar sin biogasproduktion snabbast i landet. Vi söker metanläckor på gödselbaserade anläggningar i Kalmar, Mönsterås, Hultsfred och Västervik.",
  "intro": "Produktionen av biogas i Kalmar län steg med 104 GWh under 2025, mer än i något annat län. Nya anläggningar behöver en första mätning att jämföra med.",
  "image": "/branscher/biogas",
  "sections": [
    {
      "heading": "Första mätningen på en ny anläggning",
      "paragraphs": [
        "I september 2025 invigdes en stor anläggning för flytande biogas i Mönsterås. När en ny anläggning tas i drift är det bra att söka läckor tidigt. Då finns entreprenören kvar och garantitiden löper.",
        "Mätningen blir också ett utgångsläge. Nästa gång går det att se om något har blivit sämre."
      ],
      "links": [
        {
          "href": "/branscher/biogas#miljotillstand",
          "label": "När tillståndet kräver läcksökning"
        }
      ]
    },
    {
      "heading": "Gödsel från många gårdar",
      "paragraphs": [
        "Länet har en stark tradition av biogas från stallgödsel. Gödsel ger metan redan i brunnen på gården. En anläggning som tar emot från många lantbruk behöver därför skilja på gas från lagring före rötningen och gas från själva processen."
      ]
    },
    {
      "heading": "Gasledningar mellan gårdar",
      "paragraphs": [
        "Vid Hagelsrum i Målilla går biogas i en egen ledning från gården. Sådana ledningar är långa och ligger ofta under åkermark. En drönare följer sträckan utan att köra i grödan och visar var någon behöver gå ut med handinstrument."
      ],
      "links": [
        {
          "href": "/tjanster/ldar-inspektion",
          "label": "Läcksökning längs ledningar"
        }
      ]
    },
    {
      "heading": "Grannar och lukt",
      "paragraphs": [
        "Planerade anläggningar väcker ofta frågor om lukt. Metan luktar inte, så en metanmätning svarar inte på den frågan. Behöver ni utreda lukt ska prover analyseras av ett luktlaboratorium."
      ],
      "links": [
        {
          "href": "/blogg/metanmatning-lukt-deponi-biogas",
          "label": "Skillnaden mellan metan och lukt"
        }
      ]
    }
  ],
  "faqHeading": "Frågor om uppdrag i Kalmar län",
  "faq": [
    {
      "question": "Mäter ni även på Öland?",
      "answer": "Ja. Skriv vilken typ av anläggning det gäller. Delar av Öland har skyddad natur, så flygtillstånd kontrolleras innan vi bokar."
    }
  ],
  "related": [
    {
      "href": "/branscher/biogas",
      "title": "Läcksökning på biogasanläggningar",
      "description": "Från rötkammare till uppgradering och rötrestlager."
    },
    {
      "href": "/fakta/biogasanlaggningar-sverige",
      "title": "Biogasanläggningar i Sverige",
      "description": "Antal, typer och produktion per län."
    },
    {
      "href": "/tjanster/metanmatning",
      "title": "Så mäter vi metangas",
      "description": "Med drönare, till fots och i gasbrunnar."
    },
    {
      "href": "/omraden",
      "title": "Vi mäter i hela Sverige",
      "description": "Se län för län var anläggningarna finns."
    }
  ],
  "sources": [
    {
      "href": "https://www.energimyndigheten.se/nyhetsarkiv/2026/okad-biogasproduktion-i-sverige-under-2025/",
      "title": "Energimyndigheten: Ökad biogasproduktion i Sverige under 2025"
    },
    {
      "href": "https://bioenergitidningen.se/biogasproduktionen-okade-med-12-procent-2025/",
      "title": "Bioenergitidningen: anläggningar och produktion per län 2025"
    },
    {
      "href": "https://bioenergyinternational.com/?p=94037",
      "title": "Bioenergy International: invigningen i Mönsterås"
    },
    {
      "href": "https://liu.se/nyhet/biogassystemet-ar-flexibelt-pa-manga-satt",
      "title": "Linköpings universitet: biogas i Kalmar län"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
