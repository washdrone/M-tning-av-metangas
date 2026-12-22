import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/metanmatning",
  "title": "Mäta metangas: med drönare, till fots och i gasbrunnar",
  "description": "Så mäter du metangas: laser från drönare, handinstrument till fots, mätning i gasbrunnar och gaskamera. Läcksökning och kvantifiering i hela Sverige.",
  "intro": "EcoDrone söker metanläckor och beräknar hur mycket som släpps ut. Vi mäter med laser från drönare, med handinstrument till fots, i gasbrunnar och med gaskamera. Ni får veta var gasen läcker, hur mycket det rör sig om och vad ni bör kontrollera först.",
  "facts": [
    [
      "Gör",
      "Läcksökning och kvantifiering av metan"
    ],
    [
      "För",
      "Deponier, biogasanläggningar, reningsverk och industri"
    ],
    [
      "Metoder",
      "Laser (TDLAS), gaskamera (OGI), FID, handinstrument, mätning i brunn och rör"
    ],
    [
      "Ni får",
      "Karta, läcklista och rapport med kalibreringsintyg"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ],
  "sections": [
    {
      "id": "hur",
      "heading": "Hur mäter man metangas?",
      "paragraphs": [
        "Man mäter halten i luften, halten i gassystemet eller mängden som släpps ut. Valet beror på frågan. Vill ni hitta en läcka räcker halten. Vill ni redovisa utsläppet behövs mängden i kilo per timme."
      ],
      "table": {
        "caption": "Fem sätt att mäta metangas",
        "head": [
          "Metod",
          "Visar",
          "Passar för"
        ],
        "rows": [
          [
            "Laser från drönare",
            "Var halten är förhöjd över stora ytor",
            "Deponier, ledningar, hela anläggningar"
          ],
          [
            "Handinstrument till fots",
            "Exakt punkt för läckan",
            "Täckning, kopplingar, ventiler"
          ],
          [
            "Mätning i gasbrunn och rör",
            "Hur mycket metan gasen innehåller",
            "Gassystem på deponier"
          ],
          [
            "Gaskamera (OGI)",
            "Läckan som ett moln på bild",
            "Tankar, flänsar, tak på rötkammare"
          ],
          [
            "Plymmätning med vinddata",
            "Utsläppet i kg per timme",
            "Redovisning och uppföljning"
          ]
        ]
      },
      "links": [
        {
          "href": "/fakta/metangas",
          "label": "Är metangas farligt?"
        },
        {
          "href": "/tjanster/plymmating",
          "label": "Så beräknas kg per timme"
        }
      ]
    },
    {
      "heading": "Läcksökning eller kvantifiering?",
      "paragraphs": [
        "Läcksökning svarar på var det läcker. Kvantifiering svarar på hur mycket. Många behöver läcksökningen först: hitta och täta läckorna, och mät sedan mängden som är kvar."
      ],
      "items": [
        "Läcksökning: karta med förhöjda halter och en lista över läckor att åtgärda.",
        "Kvantifiering: utsläppet i kg per timme, med vinddata och redovisad beräkning.",
        "Uppföljning: samma punkter mäts igen efter åtgärden.",
        "Underlag: resultat ni kan använda i egenkontroll, tillsyn och miljörapport."
      ]
    },
    {
      "id": "utan-dronare",
      "heading": "Kan ni mäta metan utan drönare?",
      "paragraphs": [
        "Ja. Drönaren tar stora ytor och tak. På marken kommer vi närmare och mäter inne i gassystemet. Vi kombinerar dem i samma uppdrag: drönaren visar området, handinstrumentet visar punkten. Vi mäter även metan med FID, huvudmetoden i EgMets mäthandbok."
      ],
      "items": [
        "Drönare: överblick över hela deponin eller anläggningen.",
        "Till fots med handinstrument: läckan i täckning, kopplingar och ventiler.",
        "I gasbrunnar och rör: gashalterna i systemet.",
        "Handhållen gaskamera: läckan syns på bild nära utrustningen."
      ]
    },
    {
      "heading": "Hur går en metanmätning till?",
      "paragraphs": [
        "Ni beskriver anläggningen och vad ni vill veta. Vi väljer metod."
      ],
      "items": [
        "1. Förfrågan: plats, yta, kända problem och vad resultatet ska användas till.",
        "2. Mätplan: vilka ytor och delar som mäts, med vilken metod.",
        "3. Mätning på plats: drönaren söker av ytan och vi går över misstänkta punkter från marken.",
        "4. Rapport: karta, läcklista, metod, väder och kalibreringsintyg."
      ]
    },
    {
      "heading": "Vad får ni efter mätningen?",
      "paragraphs": [
        "En karta och en lista som driftpersonalen kan gå efter, och en rapport för den som ansvarar för miljöfrågorna. Uppmätta halter och beräknade utsläpp redovisas var för sig."
      ],
      "items": [
        "Karta över mätta ytor och förhöjda halter.",
        "Läcklista med plats och uppmätt halt.",
        "Rapport med metod, mätförhållanden, osäkerhet och kalibreringsintyg.",
        "Data i digitalt format till ert kartsystem."
      ],
      "links": [
        {
          "href": "/tjanster/leveranser",
          "label": "Se vad rapporten innehåller"
        }
      ]
    },
    {
      "heading": "Vad kan en metanmätning inte visa?",
      "paragraphs": [
        "En karta över halter visar inte hur många kilo som släpps ut. Till det behövs vinddata och en beräkning. En mätning visar läget den dagen, och utsläpp varierar med väder och drift. Därför redovisar vi alltid förhållandena, och för årsutsläpp mäter man vid flera tillfällen."
      ]
    }
  ],
  "faq": [
    {
      "question": "Vad kostar en metanmätning?",
      "answer": "Läcksökning av metan kostar från 25 000 kr. Ska vi även räkna fram utsläppet i kg per timme kostar det från 50 000 kr. Priserna är exklusive moms och resa. Skicka plats och ungefärlig yta så får ni en offert."
    },
    {
      "question": "Behöver vi välja metod själva?",
      "answer": "Nej. Beskriv vad ni vill veta och vad resultatet ska användas till, så föreslår vi metod."
    },
    {
      "question": "Kan ni räkna fram hur mycket metan vi släpper ut?",
      "answer": "Ja, i kg per timme när vinden och platsen tillåter det. Säg till redan i förfrågan, för det kräver ett annat upplägg än läcksökning."
    }
  ],
  "related": [
    {
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad kostar metanmätning?",
      "description": "Se vad som styr priset och hur ni jämför offerter."
    },
    {
      "href": "/fakta/valja-matforetag",
      "title": "Så väljer ni mätföretag",
      "description": "Laboratorium, mätkonsult eller drönare: vem gör vad?"
    },
    {
      "href": "/branscher/deponier",
      "title": "Metanmätning på deponier",
      "description": "Täckning, brunnar och gassystem."
    },
    {
      "href": "/branscher/biogas",
      "title": "Metanmätning på biogasanläggningar",
      "description": "Årlig läcksökning och uppföljning."
    },
    {
      "href": "/tjanster/ogi-kamera",
      "title": "Gaskamera (OGI)",
      "description": "Gör gasläckor synliga på bild."
    },
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Så går vi från mätvärde till resultat."
    }
  ],
  "service": true,
  "interest": "metan",
  "cta": "Begär offert på metanmätning"
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
