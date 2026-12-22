import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/metanmatning-dronare",
  "title": "Metanmätning med drönare: så går det till",
  "description": "Så går metanmätning med drönare till: laser från luften, kontroll på marken och karta över läckorna. Se vad drönaren visar, väder, regler och pris.",
  "intro": "Drönaren bär en laser som mäter metan i luften under sig. På ett besök får ni en karta över hela ytan, även slänter och tak som är svåra att nå. Sedan går vi över de misstänkta punkterna från marken, så att ni vet vad som läcker.",
  "updated": "22 december 2026",
  "facts": [
    [
      "Gör",
      "Söker metanläckor från luften och bekräftar dem på marken"
    ],
    [
      "Passar",
      "Deponier, rötkammare, gaslager, ledningar och slamlager"
    ],
    [
      "Metoder",
      "Laser (TDLAS), gaskamera (OGI) och plymmätning"
    ],
    [
      "Ni får",
      "Karta, läcklista och rapport med kalibreringsintyg"
    ],
    [
      "Pris",
      "Från 25 000 kr, exklusive moms och resa"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ],
  "sections": [
    {
      "id": "steg",
      "heading": "Hur går en metanmätning med drönare till?",
      "paragraphs": [
        "Först området, sedan punkten. Vi bestämmer flygvägen i förväg, så att hela ytan täcks och mätningen går att göra om på samma sätt nästa gång."
      ],
      "items": [
        "1. Ni skickar plats, yta och vad ni vill veta.",
        "2. Vi gör en mätplan med flygväg, säkerhetszoner och metod.",
        "3. Vi kontrollerar instrumenten och loggar vind och väder.",
        "4. Drönaren flyger mönstret. Varje mätvärde får plats och tid.",
        "5. Vi går över förhöjda områden från marken och bekräftar läckan.",
        "6. Ni får karta, läcklista och rapport."
      ]
    },
    {
      "id": "visar",
      "heading": "Vad visar drönaren, och vad visar den inte?",
      "paragraphs": [
        "Lasern visar var metanhalten är förhöjd längs strålen. Den säger inte ensam hur mycket som läcker, eller vilken ventil det är."
      ],
      "table": {
        "caption": "Från luften eller från marken?",
        "head": [
          "Ni vill veta",
          "Från luften",
          "Från marken"
        ],
        "rows": [
          [
            "Var det läcker på en stor yta",
            "Ja",
            "Tar lång tid"
          ],
          [
            "Om taket på en rötkammare läcker",
            "Ja, med laser eller gaskamera",
            "Svårt utan lift"
          ],
          [
            "Exakt vilken fläns som läcker",
            "Pekar ut området",
            "Ja, med handinstrument"
          ],
          [
            "Hur gasen i en brunn ser ut",
            "Nej",
            "Ja, med prov i brunnen"
          ],
          [
            "Hur mycket hela platsen släpper ut",
            "Ja, med plymmätning och vind",
            "Med andra metoder"
          ]
        ]
      },
      "links": [
        {
          "href": "/tjanster/metanmatning",
          "label": "Jämför alla sätt att mäta metangas"
        },
        {
          "href": "/tjanster/plymmating",
          "label": "Så räknas kg per timme"
        }
      ]
    },
    {
      "id": "gaslackor",
      "heading": "Kan man hitta gasläckor med drönare?",
      "paragraphs": [
        "Ja, om gasen går att se med rätt sensor och läckan är tillräckligt stor för platsen och vinden. Metan hittas med laser eller gaskamera. VOC och SF₆ syns med gaskamera. Läckor i fjärrvärme söks på ett annat sätt, med värmekamera."
      ],
      "links": [
        {
          "href": "/tjanster/ogi-kamera",
          "label": "OGI-kamera: så syns läckan"
        },
        {
          "href": "/tjanster/ldar-inspektion",
          "label": "Läcksökning av gas i industrin"
        }
      ]
    },
    {
      "id": "deponi",
      "heading": "Hur mäter man metan på en deponi med drönare?",
      "paragraphs": [
        "Drönaren flyger parallella stråk över täckning, slänter och brunnar. Kartan visar var halten är förhöjd. Där letar vi sedan på marken efter sprickor, otäta brunnar och kanter. Ska utsläppet anges i kg per timme flyger vi även ett snitt genom gasplymen på läsidan."
      ],
      "links": [
        {
          "href": "/branscher/deponier",
          "label": "Metanmätning på deponi"
        },
        {
          "href": "/branscher/biogas",
          "label": "Läcksökning på biogasanläggningar"
        }
      ]
    },
    {
      "id": "vader",
      "heading": "Vilket väder krävs?",
      "paragraphs": [
        "Uppehåll och måttlig vind. Regn, snö och hård vind stoppar mätningen, och för svag vind gör det svårt att räkna fram ett utsläpp. Vi följer prognosen med er och väljer en ny dag om det behövs."
      ],
      "links": [
        {
          "href": "/blogg/vader-vind-metanmatning",
          "label": "Mer om väder och vind"
        }
      ]
    },
    {
      "id": "regler",
      "heading": "Vilka regler gäller för drönare 2026?",
      "paragraphs": [
        "EU:s gemensamma drönarregler gäller i Sverige. Risken avgör om flygningen hör till öppen, specifik eller certifierad kategori. Transportstyrelsen är tillsynsmyndighet. På en anläggning tillkommer era egna säkerhetszoner, och dem går vi igenom före flygning."
      ]
    },
    {
      "id": "pris",
      "heading": "Vad kostar metanmätning med drönare?",
      "paragraphs": [
        "Läcksökning av metan kostar från 25 000 kr. Ska vi även räkna fram utsläppet i kg per timme kostar det från 50 000 kr. Priserna är exklusive moms och resa."
      ],
      "links": [
        {
          "href": "/blogg/vad-kostar-metanmatning-dronare",
          "label": "Se vad som styr priset"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Måste anläggningen stängas av?",
      "answer": "Normalt inte. Läckor syns när systemet är trycksatt, så vi mäter helst i drift. Era säkerhetsregler avgör vad som går."
    },
    {
      "question": "Räcker det att bara flyga?",
      "answer": "Ibland, om ni vill ha en överblick. Ska läckan lagas behöver den bekräftas från marken, och det gör vi i samma besök."
    }
  ],
  "faqHeading": "Frågor om mätning från luften",
  "related": [
    {
      "href": "/tjanster/gasdetektion",
      "title": "Gasmätning med drönare",
      "description": "VOC, svavelväte, ammoniak och andra gaser."
    },
    {
      "href": "/tjanster/utslappsmating-dronare",
      "title": "Utsläppsmätning till luft",
      "description": "Diffusa utsläpp från ytor, tankar och rör."
    },
    {
      "href": "/tjanster/leveranser",
      "title": "Rapport, karta och läcklista",
      "description": "Se vad ni får efter mätningen."
    },
    {
      "href": "/blogg/ogi-tdlas-valja-metod",
      "title": "OGI eller TDLAS?",
      "description": "Gaskamera och laser jämförda."
    }
  ],
  "sources": [
    {
      "href": "https://www.transportstyrelsen.se/dronare/",
      "title": "Transportstyrelsen: drönare"
    },
    {
      "href": "https://www.vinnova.se/p/matning-av-metangasutslapp-fran-industriella-aktiviteter-med-dronare",
      "title": "Vinnova: mätning av metangasutsläpp med drönare"
    }
  ],
  "service": true,
  "interest": "metan",
  "cta": "Begär offert på metanmätning"
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
