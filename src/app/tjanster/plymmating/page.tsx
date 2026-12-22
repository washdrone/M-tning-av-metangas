import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/plymmating",
  "title": "Kvantifiering av metanutsläpp: plymmätning i kg/h",
  "description": "Vi kvantifierar metanutsläpp i kg per timme med plymmätning från drönare och vinddata. Se hur det går till, vad som krävs och vad ni får.",
  "intro": "Hur mycket metan släpper anläggningen ut? EcoDrone flyger genom gasplymen på läsidan, mäter halten och vinden och räknar fram utsläppet i kg per timme. Det är siffran ni behöver för att jämföra, prioritera och redovisa.",
  "sections": [
    {
      "id": "plymmatning",
      "heading": "Vad är plymmätning?",
      "paragraphs": [
        "Plymmätning är ett sätt att räkna ut hur mycket gas en hel anläggning släpper ut. Man mäter halten i ett tvärsnitt på läsidan och kombinerar den med vinden. Svaret anges i kg per timme.",
        "Metoden fångar även källor som är svåra att hitta en och en. Den visar däremot inte vilken ventil som läcker. Till det behövs läcksökning."
      ],
      "links": [
        {
          "href": "/tjanster/metanmatning-dronare",
          "label": "Metanmätning med drönare"
        }
      ]
    },
    {
      "heading": "Hur räknar man ut utsläppet i kg per timme?",
      "paragraphs": [
        "Gasen driver med vinden i en plym. Drönaren flyger ett snitt tvärs genom plymen och mäter halten på flera höjder. Halten över bakgrunden gånger vindhastigheten ger mängden som passerar. Metoden kallas massbalans."
      ],
      "items": [
        "1. Mät bakgrundshalten på lovartsidan.",
        "2. Flyg snittet på läsidan, från låg till hög höjd.",
        "3. Mät vind samtidigt.",
        "4. Räkna fram kg per timme och redovisa osäkerheten."
      ]
    },
    {
      "heading": "Vilken metod passar för att kvantifiera metan?",
      "paragraphs": [
        "Det beror på om utsläppet kommer från en hel yta eller ett rör."
      ],
      "table": {
        "caption": "Metoder för att kvantifiera metan",
        "head": [
          "Metod",
          "Mäter",
          "Bäst när"
        ],
        "rows": [
          [
            "Plymmätning med drönare",
            "Hela anläggningens utsläpp",
            "Källan är stor eller spridd"
          ],
          [
            "Spårgasmätning",
            "Hela anläggningens utsläpp",
            "Det finns väg på läsidan"
          ],
          [
            "Kammare på markytan",
            "En liten yta i taget",
            "Ni vill jämföra punkter"
          ],
          [
            "Halt och flöde i rör",
            "Ett rör eller en ventilation",
            "Utsläppet går genom en kanal"
          ]
        ]
      },
      "links": [
        {
          "href": "/branscher/deponier",
          "label": "Mätning på deponier"
        }
      ]
    },
    {
      "heading": "Vad krävs för ett bra resultat?",
      "paragraphs": [
        "Jämn vind och fri sikt genom plymen. För svag vind sprider gasen åt alla håll och för stark vind späder ut den. Går det inte att mäta en viss dag säger vi det, och väljer en ny."
      ],
      "items": [
        "Jämn vind från ett håll.",
        "Plats att flyga på läsidan.",
        "Kännedom om andra metankällor i närheten.",
        "Uppgift om driften under mätningen."
      ]
    },
    {
      "heading": "Kan kg per timme räknas om till årsutsläpp?",
      "paragraphs": [
        "Inte från en enda mätning. Utsläppet ändras med väder, årstid och drift. Mät vid flera tillfällen och redovisa hur ni har räknat däremellan."
      ]
    },
    {
      "heading": "Vad får ni?",
      "paragraphs": [
        "En rapport där det går att följa vägen från mätvärde till resultat."
      ],
      "items": [
        "Utsläppet i kg per timme med osäkerhet.",
        "Karta över plymen och flygvägen.",
        "Vind, bakgrund och drift vid mätningen.",
        "Kalibreringsintyg för instrumentet."
      ],
      "links": [
        {
          "href": "/tjanster/leveranser",
          "label": "Se innehållet i rapporten"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Vad är skillnaden mellan läcksökning och kvantifiering?",
      "answer": "Läcksökning visar var gas läcker ut. Kvantifiering beräknar hur mycket som släpps ut, till exempel i kg/h. Kvantifiering kräver vinddata och ett särskilt mätupplägg."
    }
  ],
  "related": [
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Så går vi från mätvärde till resultat."
    },
    {
      "href": "/tjanster/metanmatning",
      "title": "Så mäter man metangas",
      "description": "Läcksökning och kvantifiering, metod för metod."
    },
    {
      "href": "/compliance/csrd",
      "title": "CSRD och Scope 1",
      "description": "När mätdata kan komplettera klimatrapporteringen."
    },
    {
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad kostar metanmätning?",
      "description": "Se vad som styr priset och hur ni jämför offerter."
    }
  ],
  "service": true,
  "interest": "metan",
  "facts": [
    [
      "Gör",
      "Beräknar utsläppet i kg per timme"
    ],
    [
      "Passar",
      "Deponier, reningsverk, rötrestlager och hela anläggningar"
    ],
    [
      "Metod",
      "Massbalans: halt genom plymen gånger vind"
    ],
    [
      "Ni får",
      "Resultat med osäkerhet, indata och beräkning"
    ],
    [
      "Pris",
      "Metan med kg per timme från 50 000 kr, exklusive moms och resa"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ],
  "cta": "Begär offert på kvantifiering",
  "updated": "22 december 2026"
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
