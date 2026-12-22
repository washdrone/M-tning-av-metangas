import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/branscher/biogas",
  "title": "Metanmätning och läcksökning på biogasanläggningar",
  "description": "Läcksökning och metanmätning på biogasanläggningar, från 25 000 kr. Se var det läcker, vad EgMet kräver varje år och vad ni får.",
  "intro": "EcoDrone söker igenom hela biogasanläggningen efter metanläckor: rötkammare, gaslager, rörbryggor och uppgradering. Gaskameran visar läckan på bild, lasern når tak och höga delar och handinstrumentet pekar ut punkten. Ni får en läcklista att åtgärda efter.",
  "updated": "22 december 2026",
  "sections": [
    {
      "heading": "Var läcker en biogasanläggning?",
      "paragraphs": [
        "På toppen av rötkammaren, i fläns- och ventilförband, i uppgraderingen och i rötrestlagret. EgMets systembeskrivning pekar ut de punkterna. Höga delar är svåra att nå från marken, och där gör drönaren mest nytta."
      ],
      "table": {
        "caption": "Vad vi kontrollerar och hur",
        "head": [
          "Del",
          "Vanliga läckställen",
          "Metod"
        ],
        "rows": [
          [
            "Rötkammare",
            "Säkerhetsventil, bräddavlopp, manluckor, omrörarens tätning",
            "Gaskamera och laser från drönare"
          ],
          [
            "Gaslager",
            "Duk, infästningar och ventiler",
            "Gaskamera från drönare och mark"
          ],
          [
            "Ledningar och fläktar",
            "Flänsförband och ventiler",
            "Handinstrument och gaskamera"
          ],
          [
            "Uppgradering",
            "Restgas, kompressorer, flänsar på rörliga rör",
            "Handinstrument och gaskamera"
          ],
          [
            "Rötrestlager",
            "Öppna ytor, tankar och avluftning",
            "Laser från drönare"
          ]
        ]
      }
    },
    {
      "heading": "Hur hittar man läckor på en biogasanläggning?",
      "paragraphs": [
        "Gå igenom gassystemet del för del med gaskamera, laser och handinstrument, och bekräfta varje träff på nära håll. Vi planerar efter er drift och går igenom säkerhetszonerna med er innan vi börjar."
      ],
      "items": [
        "1. Vi går igenom gassystemet på ritning och bestämmer ordningen.",
        "2. Drönaren söker av tak, lager och ytor.",
        "3. Vi bekräftar varje misstänkt läcka från marken.",
        "4. Ni får läcklistan med bild, plats och uppmätt halt.",
        "5. När ni har tätat mäter vi samma punkter igen om ni vill."
      ],
      "id": "hitta"
    },
    {
      "id": "egmet",
      "heading": "Vad kräver EgMet av er anläggning?",
      "paragraphs": [
        "EgMet (Egenkontroll metanemissioner) är Avfall Sveriges och Svenskt Vattens frivilliga system för biogas- och uppgraderingsanläggningar. Tre saker återkommer: täta egna kontroller, en noggrann läcksökning varje år och en mätning av utsläppen vart tredje år.",
        "EcoDrone hjälper er med den årliga läcksökningen. Enligt mäthandboken från 2025 kan det vara en fördel att ta in någon utifrån, så att man inte blir hemmablind. Vi mäter även metan med FID, huvudmetoden i EgMets mäthandbok. Utsläppsmätningen vart tredje år beställer ni av en oberoende mätkonsult på Avfall Sveriges lista."
      ],
      "items": [
        "Varje månad: kontroll av utvalda punkter, i första hand av egen personal.",
        "Varje år: noggrann läcksökning av hela anläggningen.",
        "Minst vart tredje år: utsläppen mäts och beräknas av en extern, oberoende mätkonsult.",
        "Inom tre månader efter mätningen: dokumentationen skickas till EgMets kansli.",
        "Inför besöket: ta fram ritning på gassystemet, förra läcklistan och vad som har åtgärdats."
      ],
      "links": [
        {
          "href": "https://www.avfallsverige.se/fakta-statistik/avfallsbehandling/biologisk-atervinning/egenkontroll-metanemissioner/",
          "label": "Avfall Sveriges lista över mätkonsulter"
        }
      ]
    },
    {
      "id": "miljotillstand",
      "heading": "Kräver ert miljötillstånd läcksökning av metan?",
      "paragraphs": [
        "Ett vanligt villkor är att anläggningen ska söka metanläckor systematiskt och åtgärda dem som hittas. Hur ofta och hur står ofta i kontrollprogrammet.",
        "EcoDrone söker igenom anläggningen och lämnar en lista som går rakt in i egenkontrollen. Er personal gör de tätare kontrollerna däremellan."
      ],
      "items": [
        "Vad: skissa gassystemet och märk ut punkter som kan läcka.",
        "Hur: ange metod och instrument för varje del.",
        "När: bestäm intervall för egna kontroller och för den årliga genomgången.",
        "Efteråt: dokumentera läcka, åtgärd, datum och ny kontroll."
      ]
    },
    {
      "heading": "Vad är läckan värd?",
      "paragraphs": [
        "Det går att räkna ut när läckan är mätt i kg per timme. Multiplicera med drifttiden och ert gaspris. En uppmätt halt räcker inte, för den säger inget om mängden. Säg till i förfrågan om ni vill ha mängden med."
      ],
      "links": [
        {
          "href": "/tjanster/plymmating",
          "label": "Så mäts kg per timme"
        }
      ]
    },
    {
      "heading": "Vad behöver vi veta för att lämna offert?",
      "paragraphs": [
        "Några rader räcker."
      ],
      "items": [
        "Var anläggningen ligger och vilka delar som ska med.",
        "Kända läckor och tidigare resultat.",
        "Om villkor, kontrollprogram eller EgMet styr kontrollen.",
        "Önskad tid och kontaktperson på plats."
      ],
      "links": [
        {
          "href": "/blogg/vad-kostar-metanmatning-dronare",
          "label": "Vad kostar metanmätning?"
        }
      ]
    }
  ],
  "related": [
    {
      "href": "/fakta/biogasanlaggningar-sverige",
      "title": "Biogasanläggningar i Sverige",
      "description": "Antal och produktion i varje län, och var anläggningarna läcker mest."
    },
    {
      "href": "/blogg/metanlackage-biogas-kontrollpunkter",
      "title": "Kontrollpunkter för metanläckage",
      "description": "Lista för er egen rondering."
    },
    {
      "href": "/tjanster/ogi-kamera",
      "title": "Gaskamera (OGI)",
      "description": "Så ser en läcka ut på bild."
    },
    {
      "href": "/fakta/valja-matforetag",
      "title": "Så väljer ni mätföretag",
      "description": "Laboratorium, mätkonsult eller drönare: vem gör vad?"
    },
    {
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad kostar metanmätning?",
      "description": "Frånpriser och vad som styr dem."
    },
    {
      "href": "/tjanster/leveranser",
      "title": "Rapport, karta och resultatlista",
      "description": "Se vad ni får efter mätningen."
    }
  ],
  "sources": [
    {
      "href": "https://www.avfallsverige.se/media/1lknc1xy/egmet-systembeskrivning-2025_final.pdf",
      "title": "Avfall Sverige och Svenskt Vatten: Egenkontroll metanemissioner, systembeskrivning 2025 (PDF)"
    },
    {
      "href": "https://www.avfallsverige.se/media/kwmfdftb/egmet-ma-thandbok-2025_final.pdf",
      "title": "EgMet rapport 2:2025: Mäthandbok, avsnittet om läcksökning (PDF)"
    },
    {
      "href": "https://www.naturvardsverket.se/4ac460/contentassets/e54a650ab51a46dbbe614cfdcb077d6a/2020-11-25-mpd-halland.pdf",
      "title": "Exempel på tillståndsvillkor om läcksökning, Miljöprövningsdelegationen i Halland 2020 (PDF)"
    }
  ],
  "service": true,
  "interest": "biogas",
  "cta": "Begär offert på läcksökning",
  "faq": [
    {
      "question": "Kan vi mäta metanutsläppen själva?",
      "answer": "Ja, den löpande läcksökningen görs i första hand av er egen personal. Är ni med i EgMet ska en extern, oberoende mätkonsult mäta och beräkna utsläppen minst vart tredje år."
    },
    {
      "question": "Hur ofta ska en biogasanläggning läcksökas?",
      "answer": "Noggrant en gång per år, och med tätare egna kontroller däremellan, enligt EgMet. Ert tillstånd kan kräva mer."
    },
    {
      "question": "Lagar ni läckan också?",
      "answer": "Nej. Vi hittar och dokumenterar den. Er driftpersonal eller er leverantör tätar, och vi kan mäta igen efteråt."
    }
  ],
  "facts": [
    [
      "Gör",
      "Årlig läcksökning och uppföljning efter åtgärd"
    ],
    [
      "Delar",
      "Rötkammare, gaslager, ledningar, fackla, uppgradering"
    ],
    [
      "Metoder",
      "Gaskamera (OGI), laser (TDLAS), FID, handinstrument"
    ],
    [
      "Ni får",
      "Läcklista med bild, plats och halt, samt rapport"
    ],
    [
      "Pris",
      "Läcksökning från 25 000 kr, exklusive moms och resa"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
