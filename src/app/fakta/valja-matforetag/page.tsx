import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/fakta/valja-matforetag",
  "title": "Vem mäter metan? Så väljer ni rätt mätföretag",
  "description": "Laboratorium, mätkonsult, forskningsinstitut eller drönarföretag? Se vem som mäter metan i Sverige, vad de gör och vad ni ska fråga före beställning.",
  "intro": "Fyra sorters aktörer mäter metan i Sverige, och de är bra på olika saker. Ett ackrediterat laboratorium mäter i skorsten. En mätkonsult inom EgMet mäter biogasanläggningar vart tredje år. Ett drönarföretag som EcoDrone hittar läckor över stora ytor och på höga delar.",
  "image": "/branscher/biogas",
  "updated": "22 december 2026",
  "interest": "metan",
  "cta": "Fråga om er mätning passar oss",
  "sections": [
    {
      "heading": "Vem mäter metan i Sverige?",
      "paragraphs": [
        "Börja med vad resultatet ska användas till. Det avgör vem ni ska ringa."
      ],
      "table": {
        "caption": "Fyra sorters mätföretag",
        "head": [
          "Aktör",
          "Gör bäst",
          "Välj när"
        ],
        "rows": [
          [
            "Ackrediterat labb",
            "Mätning i skorsten",
            "Villkoret kräver ackreditering"
          ],
          [
            "Mätkonsult (EgMet)",
            "Utsläpp från biogas",
            "Det är dags för mätningen vart tredje år"
          ],
          [
            "Institut",
            "Långa mätserier",
            "Ni ska utreda en process på djupet"
          ],
          [
            "Drönarföretag (EcoDrone)",
            "Stora ytor och höga delar",
            "Ni ska hitta läckor eller mäta en deponi"
          ]
        ]
      }
    },
    {
      "heading": "Vem ska ni välja för er anläggning?",
      "paragraphs": [
        "Ofta behövs två: en som hittar läckorna och en som gör den formella mätningen."
      ],
      "items": [
        "Deponi: läcksökning med laser från drönare och till fots, plymmätning för mängden.",
        "Biogasanläggning: årlig läcksökning med gaskamera, och mätkonsult inom EgMet vart tredje år.",
        "Reningsverk: karta över metan och lustgas från drönare, och fasta instrument om ni ska styra processen.",
        "Panna eller process med skorsten: ackrediterat laboratorium."
      ],
      "links": [
        {
          "href": "/branscher/deponier",
          "label": "Deponi"
        },
        {
          "href": "/branscher/biogas",
          "label": "Biogas"
        },
        {
          "href": "/branscher/reningsverk",
          "label": "Reningsverk"
        }
      ]
    },
    {
      "heading": "Vad ska ni fråga innan ni beställer?",
      "paragraphs": [
        "Ställ samma frågor till alla, så blir offerterna lätta att jämföra."
      ],
      "items": [
        "Får vi veta var det läcker, hur mycket, eller båda?",
        "Vilket instrument används, och finns kalibreringsintyg?",
        "Mäter ni bara från luften, eller även från marken?",
        "Hur redovisas osäkerhet och väder?",
        "Vad händer om vädret är fel den dagen?",
        "Ingår resa, rapport och genomgång i priset?",
        "Kan ni mäta igen efter att vi har tätat?"
      ],
      "links": [
        {
          "href": "/blogg/vad-kostar-metanmatning-dronare",
          "label": "Vad som styr priset"
        }
      ]
    },
    {
      "heading": "Var hittar ni listorna?",
      "paragraphs": [
        "Avfall Sverige har en lista över mätkonsulter som erbjuder mätning enligt EgMets handbok. Swedac har ett sökbart register över ackrediterade laboratorier."
      ],
      "links": [
        {
          "href": "https://www.avfallsverige.se/fakta-statistik/avfallsbehandling/biologisk-atervinning/egenkontroll-metanemissioner/",
          "label": "Avfall Sverige: EgMet"
        },
        {
          "href": "https://ackrediteringar.swedac.se/",
          "label": "Swedacs register"
        }
      ]
    },
    {
      "heading": "Vad gör EcoDrone?",
      "paragraphs": [
        "EcoDrone söker metanläckor och kvantifierar utsläpp med laser, gaskamera, handinstrument och plymmätning. Vi arbetar i hela Sverige. Vi gör inte ackrediterade skorstensmätningar, och säger till när en annan aktör passar er bättre."
      ],
      "links": [
        {
          "href": "/tjanster/metanmatning",
          "label": "Så mäter vi metan"
        }
      ]
    }
  ],
  "sources": [
    {
      "href": "https://www.avfallsverige.se/fakta-statistik/avfallsbehandling/biologisk-atervinning/egenkontroll-metanemissioner/",
      "title": "Avfall Sverige: Egenkontroll metanemissioner, lista över mätkonsulter"
    },
    {
      "href": "https://ackrediteringar.swedac.se/",
      "title": "Swedac: register över ackrediterade organ"
    }
  ],
  "related": [
    {
      "href": "/tjanster/metanmatning",
      "title": "Så mäter man metangas",
      "description": "Fem metoder och vad de visar."
    },
    {
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad kostar metanmätning?",
      "description": "Se vad som styr priset och hur ni jämför offerter."
    },
    {
      "href": "/tjanster/utslappsmating-dronare",
      "title": "Utsläppsmätning till luft",
      "description": "Skorsten eller diffusa utsläpp?"
    },
    {
      "href": "/omraden",
      "title": "Mätning i hela Sverige",
      "description": "Se anläggningarna i ert län."
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
