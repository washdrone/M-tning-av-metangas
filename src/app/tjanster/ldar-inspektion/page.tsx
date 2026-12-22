import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/ldar-inspektion",
  "title": "LDAR och läcksökning av gas i industrin",
  "description": "Läcksökning av metan, VOC och SF₆ i industrin. Vi hittar läckorna, ni lagar och vi kontrollerar igen. Se metod per gas och vad LDAR kräver.",
  "intro": "EcoDrone söker gasläckor på industri- och gasanläggningar. Varje läcka får bild, plats och nummer, så att den går att laga och kontrollera igen. Vi arbetar från marken vid flänsar, ventiler och pumpar och tar höga delar med drönare.",
  "sections": [
    {
      "heading": "Vad betyder LDAR?",
      "paragraphs": [
        "LDAR står för Leak Detection and Repair: hitta läckor, laga dem och kontrollera att de är täta. EcoDrone gör första och sista steget. Lagningen gör er driftpersonal eller er leverantör."
      ],
      "table": {
        "caption": "Vem gör vad i LDAR",
        "head": [
          "Steg",
          "Vem",
          "Resultat"
        ],
        "rows": [
          [
            "Hitta läckan",
            "EcoDrone",
            "Numrerad lista med bild"
          ],
          [
            "Laga",
            "Ni eller er leverantör",
            "Åtgärd och datum"
          ],
          [
            "Kontrollera igen",
            "EcoDrone",
            "Bild på samma punkt efter lagning"
          ]
        ]
      }
    },
    {
      "heading": "Vad kontrolleras?",
      "paragraphs": [
        "Alla ställen där gas under tryck kan ta sig ut. Drönaren gör att höga delar kan kontrolleras utan ställning eller lift."
      ],
      "items": [
        "Flänsar, ventiler, packningar och kopplingar.",
        "Pumpar, kompressorer och tätningar.",
        "Tankar, tankväggar och tak.",
        "Rörbryggor, facklor och avluftning."
      ]
    },
    {
      "heading": "Vilken metod passar för vilken gas?",
      "paragraphs": [
        "Gaskameran visar läckan som rörlig bild och är bäst när man ska peka ut en fläns. Lasern mäter metan längs strålen och är bäst för att söka av många meter snabbt. I samma uppdrag kompletterar de varandra."
      ],
      "links": [
        {
          "href": "/blogg/ogi-tdlas-valja-metod",
          "label": "Jämför OGI och TDLAS"
        }
      ],
      "table": {
        "caption": "Metod per gas",
        "head": [
          "Gas",
          "Metod",
          "Visar"
        ],
        "rows": [
          [
            "Metan",
            "Laser och gaskamera",
            "Var halten är förhöjd, och läckan på bild"
          ],
          [
            "VOC",
            "Gaskamera",
            "Läckan på bild"
          ],
          [
            "SF₆",
            "Gaskamera",
            "Läckan på bild vid ställverk och brytare"
          ]
        ]
      }
    },
    {
      "heading": "Gäller EU:s metanförordning er?",
      "paragraphs": [
        "Den gäller olja, fossil gas och kol. Artikel 14 och bilaga I anger hur ofta komponenter ska kontrolleras och vad instrumentet ska klara. Biogasanläggningar, deponier och reningsverk styrs i stället av tillstånd och egenkontroll. Skicka era krav så stämmer vi av metoden mot dem före mätningen."
      ],
      "links": [
        {
          "href": "/compliance/eu-metanforordning",
          "label": "Vilka som omfattas och när"
        }
      ]
    },
    {
      "heading": "Vad behöver vi veta för att lämna offert?",
      "paragraphs": [
        "Ungefärligt antal komponenter eller en ritning räcker långt."
      ],
      "items": [
        "Plats, typ av anläggning och vilka gaser.",
        "Antal komponenter eller område.",
        "Säkerhetszoner och tillträdeskrav.",
        "Tidigare läcklistor, om ni har."
      ]
    }
  ],
  "related": [
    {
      "href": "/compliance/eu-metanforordning",
      "title": "EU:s metanförordning",
      "description": "Vem som omfattas och vilka datum som gäller."
    },
    {
      "href": "/branscher/olja-gas",
      "title": "Olja, gas och industri",
      "description": "Läcksökning på raffinaderier och gasanläggningar."
    },
    {
      "href": "/tjanster/ogi-kamera",
      "title": "Gaskamera (OGI)",
      "description": "Gör gasläckor synliga på bild."
    },
    {
      "href": "/tjanster/leveranser",
      "title": "Rapport, karta och resultatlista",
      "description": "Se vad ni får efter mätningen."
    },
    {
      "href": "/blogg/ldar-uppfoljning-efter-reparation",
      "title": "Följ upp efter lagning",
      "description": "Så håller ni ihop läcka, åtgärd och ny kontroll."
    }
  ],
  "sources": [
    {
      "href": "https://eur-lex.europa.eu/eli/reg/2024/1787/oj/eng",
      "title": "Förordning (EU) 2024/1787 – särskilt artikel 1, artikel 14 och bilaga I"
    }
  ],
  "faq": [
    {
      "question": "Kan ni göra LDAR-inspektion med OGI-kamera?",
      "answer": "Ja, från drönare och med handhållen kamera. Lasersensor används för metan."
    },
    {
      "question": "Måste anläggningen stängas av?",
      "answer": "Målet är att mäta i drift, eftersom läckor syns när systemet är trycksatt. Era säkerhetsregler avgör vad som går."
    }
  ],
  "service": true,
  "interest": "ldar",
  "cta": "Begär offert på läcksökning",
  "facts": [
    [
      "Gör",
      "Steget Leak Detection: hitta och dokumentera läckor"
    ],
    [
      "Gaser",
      "Metan, VOC och SF₆"
    ],
    [
      "Metoder",
      "Gaskamera (OGI) och laser (TDLAS), från drönare och mark"
    ],
    [
      "Ni får",
      "Numrerad läcklista med bild, plats och datum"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ],
  "updated": "22 december 2026"
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
