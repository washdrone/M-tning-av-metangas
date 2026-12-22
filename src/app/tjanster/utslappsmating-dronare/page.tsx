import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/utslappsmating-dronare",
  "title": "Utsläppsmätning och emissionsmätning till luft",
  "description": "Utsläppsmätning till luft av diffusa utsläpp från industri, deponier och reningsverk. Se vad emissionsmätning är, hur ofta man mäter och vem som får göra det.",
  "intro": "EcoDrone mäter utsläpp som inte går genom en skorsten: från ytor, tankar, bassänger, lager och rör. Vi mäter från drönare och från marken, i hela Sverige. Ni får veta var utsläppet sker, vilka gaser det gäller och vad ni bör åtgärda först.",
  "facts": [
    [
      "Gör",
      "Emissionsmätning av diffusa utsläpp till luft"
    ],
    [
      "Skorsten",
      "Tillsammans med ackrediterat laboratorium"
    ],
    [
      "Mäter",
      "Metan, lustgas, VOC, H₂S, NH₃, CO₂, CO, SO₂, NOₓ, partiklar, SF₆"
    ],
    [
      "För",
      "Industri, deponier, biogas, reningsverk, hamnar och gruvor"
    ],
    [
      "Ni får",
      "Karta, resultat per källa och rapport med kalibreringsintyg"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ],
  "image": "/branscher/olja-gas",
  "sections": [
    {
      "id": "emissionsmatning",
      "heading": "Vad är emissionsmätning?",
      "paragraphs": [
        "Emissionsmätning är samma sak som utsläppsmätning: man mäter vad en verksamhet släpper ut till luften. Resultatet anges som halt eller som mängd per timme. Det finns två slag, och de kräver olika utrustning."
      ],
      "table": {
        "caption": "Skorsten eller diffusa utsläpp?",
        "head": [
          "",
          "Skorsten och kanal",
          "Diffusa utsläpp"
        ],
        "rows": [
          [
            "Kommer från",
            "Panna, process, ventilation",
            "Ytor, tankar, bassänger, läckor"
          ],
          [
            "Mäts",
            "Inne i kanalen",
            "Utifrån, från luft och mark"
          ],
          [
            "Görs av",
            "Ackrediterat laboratorium, som vi tar in som partner",
            "EcoDrone"
          ],
          [
            "Vanlig fråga",
            "Klarar vi gränsvärdet?",
            "Var läcker det och hur mycket?"
          ]
        ]
      }
    },
    {
      "heading": "Vilka utsläpp kan ni mäta?",
      "paragraphs": [
        "Tala om vilken gas eller vilket problem det gäller, så väljer vi instrument."
      ],
      "table": {
        "caption": "Gaser och partiklar",
        "head": [
          "Ämne",
          "Vanlig källa",
          "Läs mer om"
        ],
        "rows": [
          [
            "Metan",
            "Deponi, biogas, slam, gasledning",
            "Metanmätning"
          ],
          [
            "Lustgas",
            "Kväverening på reningsverk",
            "Reningsverk"
          ],
          [
            "VOC",
            "Tankar, lastning, kemikalier",
            "Gasdetektion"
          ],
          [
            "Svavelväte och ammoniak",
            "Slam, gödsel, process",
            "Gasdetektion"
          ],
          [
            "CO₂, CO, SO₂, NOₓ",
            "Förbränning och process",
            "Gasdetektion"
          ],
          [
            "Partiklar PM10 och PM2.5",
            "Damm från gruva, täkt och hamn",
            "Luftkvalitet"
          ],
          [
            "SF₆",
            "Ställverk och brytare",
            "Gaskamera"
          ]
        ]
      },
      "links": [
        {
          "href": "/tjanster/metanmatning",
          "label": "Metanmätning"
        },
        {
          "href": "/tjanster/gasdetektion",
          "label": "Gasdetektion"
        },
        {
          "href": "/tjanster/luftkvalitet",
          "label": "Luftkvalitet"
        },
        {
          "href": "/tjanster/ogi-kamera",
          "label": "Gaskamera"
        }
      ]
    },
    {
      "id": "periodisk",
      "heading": "Vad är en periodisk utsläppsmätning?",
      "paragraphs": [
        "En mätning som upprepas med bestämda mellanrum, ofta för att visa att villkoren i ett miljötillstånd följs. Hur ofta och med vilken metod står i tillståndet eller kontrollprogrammet. Är biogasanläggningen med i branschens system EgMet mäts metanutsläppet minst vart tredje år och läckor söks varje år."
      ],
      "links": [
        {
          "href": "/branscher/biogas#egmet",
          "label": "Vad EgMet kräver"
        }
      ],
      "items": [
        "Hur ofta: läs villkoren i tillståndet och kontrollprogrammet.",
        "Vad: samma källor och samma metod varje gång.",
        "Efteråt: jämför med förra mätningen och skriv vad som ändrats i driften."
      ]
    },
    {
      "id": "ackrediterad",
      "heading": "Måste mätningen göras av ett ackrediterat laboratorium?",
      "paragraphs": [
        "Ibland. Står det i villkoret att mätningen ska vara ackrediterad, vilket är vanligt för skorstenar, tar vi in ett ackrediterat laboratorium som partner. Laboratoriet gör mätningen i kanalen och svarar för den.",
        "Står det inget om ackreditering, eller gäller frågan diffusa utsläpp och läckor, gör EcoDrone mätningen. Är ni osäkra avgör er tillsynsmyndighet."
      ],
      "links": [
        {
          "href": "https://ackrediteringar.swedac.se/",
          "label": "Sök i Swedacs register"
        },
        {
          "href": "/fakta/valja-matforetag",
          "label": "Så väljer ni mätföretag"
        }
      ]
    },
    {
      "heading": "Hur går en utsläppsmätning till?",
      "paragraphs": [
        "I fyra steg. Samma mätplan kan användas igen nästa år, så att resultaten går att jämföra."
      ],
      "items": [
        "1. Vi går igenom anläggningen, gaserna och vad ni ska visa.",
        "2. Ni får en mätplan med ytor, metod och tid.",
        "3. Vi mäter från luften och från marken och loggar vind och väder.",
        "4. Ni får karta, resultat per källa och rapport med osäkerhet och kalibreringsintyg."
      ]
    },
    {
      "id": "dronare",
      "heading": "Hur fungerar utsläppsmätning med drönare?",
      "paragraphs": [
        "Drönaren bär en gassensor och flyger ett bestämt mönster över området. Varje mätvärde får position och tid. Resultatet blir en karta som visar var halterna är förhöjda. Drönaren passar för ytor, tankar och tak. Nära en ventil eller i ett rör mäter vi från marken."
      ],
      "links": [
        {
          "href": "/tjanster/metanmatning-dronare",
          "label": "Metanmätning med drönare"
        },
        {
          "href": "/tjanster/gasdetektion",
          "label": "Gasmätning med drönare"
        }
      ]
    },
    {
      "heading": "Vad används resultatet till?",
      "paragraphs": [
        "Till beslut och redovisning."
      ],
      "items": [
        "Hitta vilken del av anläggningen som släpper ut mest.",
        "Visa för tillsynsmyndigheten att ni har kontroll.",
        "Byta schabloner mot uppmätta värden i miljörapporten.",
        "Kontrollera att en åtgärd har haft effekt."
      ],
      "links": [
        {
          "href": "/blogg/diffusa-utslapp-guide",
          "label": "Så mäts diffusa utsläpp"
        },
        {
          "href": "/compliance/miljorapportering",
          "label": "Mätdata i miljörapporten"
        }
      ]
    }
  ],
  "faq": [
    {
      "question": "Vad kostar en utsläppsmätning?",
      "answer": "Gäller det metan kostar läcksökning från 25 000 kr, exklusive moms och resa. För andra gaser styr ytan, antalet ämnen och resan. Skicka plats och vad ni ska mäta så får ni en offert."
    },
    {
      "question": "Kan ni mäta i dåligt väder?",
      "answer": "Nej, inte i regn, snö eller hård vind. Då väljer vi en ny dag, eftersom vädret annars förstör resultatet."
    }
  ],
  "related": [
    {
      "href": "/tjanster/plymmating",
      "title": "Utsläpp i kg per timme",
      "description": "Så kvantifieras ett diffust utsläpp."
    },
    {
      "href": "/fakta/valja-matforetag",
      "title": "Så väljer ni mätföretag",
      "description": "Laboratorium, mätkonsult eller drönare: vem gör vad?"
    },
    {
      "href": "/branscher",
      "title": "Branscher vi mäter åt",
      "description": "Se upplägg för er typ av anläggning."
    },
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Så går vi från mätvärde till resultat."
    }
  ],
  "service": true,
  "interest": "utslapp",
  "updated": "22 december 2026",
  "cta": "Begär offert på utsläppsmätning"
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
