import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/leveranser",
  "title": "Mätrapport, karta och läcklista: det här får ni",
  "description": "Se vad ni får efter en metanmätning eller utsläppsmätning: karta, läcklista, rapport med kalibreringsintyg och data till ert kartsystem.",
  "intro": "Efter mätningen får ni en karta som visar var, en lista som visar vad som ska kontrolleras och en rapport som visar hur vi kom fram till det. Driften och miljöansvarig får varsitt underlag ur samma mätning.",
  "sections": [
    {
      "heading": "Vad innehåller mätrapporten?",
      "paragraphs": [
        "Rapporten går att läsa på två sätt. Första sidan räcker för den som ska fatta beslut. Resten är för den som ska granska."
      ],
      "items": [
        "Svaret på er fråga, på första sidan.",
        "Vad som mättes, var och när.",
        "Instrument, metod och kalibreringsintyg.",
        "Vind, väder och drift under mätningen.",
        "Resultat med osäkerhet, och vad som inte gick att mäta.",
        "Vad vi föreslår att ni gör först."
      ]
    },
    {
      "heading": "Vem använder vad?",
      "paragraphs": [
        "Säg till vilka som ska ha materialet, så anpassar vi formatet."
      ],
      "table": {
        "caption": "Tre underlag ur samma mätning",
        "head": [
          "Underlag",
          "Används av",
          "Till"
        ],
        "rows": [
          [
            "Läcklista",
            "Drift och underhåll",
            "Laga och bocka av"
          ],
          [
            "Karta",
            "Drift och projektledare",
            "Hitta rätt på plats"
          ],
          [
            "Rapport",
            "Miljöansvarig och tillsyn",
            "Egenkontroll och miljörapport"
          ]
        ]
      }
    },
    {
      "heading": "Vad är skillnaden mellan halt och utsläpp?",
      "paragraphs": [
        "Halten är det instrumentet läser av, till exempel ppm. Utsläppet är mängden, i kg per timme, och räknas fram med vinddata. I rapporten står de var för sig, så att ingen blandar ihop dem."
      ],
      "links": [
        {
          "href": "/tjanster/plymmating",
          "label": "Så kvantifieras ett utsläpp"
        }
      ]
    },
    {
      "heading": "Kan resultatet jämföras nästa år?",
      "paragraphs": [
        "Ja, om samma punkter mäts på samma sätt. Därför har varje läcka ett nummer och varje mätyta en gräns på kartan. Vid återbesöket ser ni vad som är åtgärdat, vad som är kvar och vad som är nytt."
      ]
    }
  ],
  "related": [
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Förstå skillnaden mellan detektion, koncentration och beräknat utsläppsflöde."
    },
    {
      "href": "/case",
      "title": "Exempeluppdrag",
      "description": "Illustrativa tillämpningar för deponi och biogas."
    },
    {
      "href": "/tjanster/metanmatning",
      "title": "Metanmätning med drönare",
      "description": "Kartlägg metan och planera vidare kontroll."
    },
    {
      "href": "/compliance/csrd",
      "title": "CSRD och Scope 1",
      "description": "När mätdata kan komplettera klimatrapporteringen."
    }
  ],
  "facts": [
    [
      "Karta",
      "Mätt yta och förhöjda halter"
    ],
    [
      "Läcklista",
      "Nummer, plats, halt och bild"
    ],
    [
      "Rapport",
      "Metod, resultat, väder, osäkerhet och kalibreringsintyg"
    ],
    [
      "Data",
      "CSV och GeoJSON till ert system"
    ]
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
