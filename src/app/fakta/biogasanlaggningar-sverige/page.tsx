import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/fakta/biogasanlaggningar-sverige",
  "title": "Hur många biogasanläggningar finns det i Sverige?",
  "description": "Sverige hade 343 biogasanläggningar 2025. Se hur många som finns i varje län, vilka typer det är och var de läcker metan.",
  "intro": "Det fanns 343 biogasanläggningar i Sverige 2025. De producerade 2 688 GWh. Flest finns i Västra Götaland och Skåne, som tillsammans har 103 stycken.",
  "image": "/branscher/biogas",
  "cta": "Fråga om läcksökning",
  "interest": "metan",
  "updated": "22 december 2026",
  "sections": [
    {
      "id": "lan",
      "heading": "Var finns biogasanläggningarna?",
      "paragraphs": [
        "De finns i alla 21 län. Skåne producerar mest gas, följt av Västra Götaland och Stockholm. De tre länen står för ungefär hälften av produktionen."
      ],
      "table": {
        "caption": "Biogasanläggningar och produktion per län 2025. Länens siffror är avrundade.",
        "head": [
          "Län",
          "Anläggningar",
          "GWh"
        ],
        "rows": [
          [
            "Västra Götaland",
            "52",
            "463"
          ],
          [
            "Skåne",
            "51",
            "509"
          ],
          [
            "Östergötland",
            "23",
            "181"
          ],
          [
            "Stockholm",
            "21",
            "366"
          ],
          [
            "Kalmar",
            "21",
            "179"
          ],
          [
            "Jönköping",
            "20",
            "94"
          ],
          [
            "Halland",
            "15",
            "123"
          ],
          [
            "Västernorrland",
            "13",
            "86"
          ],
          [
            "Örebro",
            "13",
            "133"
          ],
          [
            "Blekinge",
            "12",
            "27"
          ],
          [
            "Värmland",
            "12",
            "18"
          ],
          [
            "Dalarna",
            "11",
            "24"
          ],
          [
            "Jämtland",
            "11",
            "31"
          ],
          [
            "Södermanland",
            "11",
            "67"
          ],
          [
            "Västmanland",
            "11",
            "83"
          ],
          [
            "Gävleborg",
            "10",
            "51"
          ],
          [
            "Kronoberg",
            "9",
            "51"
          ],
          [
            "Uppsala",
            "9",
            "83"
          ],
          [
            "Norrbotten",
            "8",
            "26"
          ],
          [
            "Västerbotten",
            "7",
            "60"
          ],
          [
            "Gotland",
            "3",
            "35"
          ],
          [
            "Hela Sverige",
            "343",
            "2 688"
          ]
        ]
      },
      "links": [
        {
          "href": "/omraden",
          "label": "Mätning län för län"
        }
      ]
    },
    {
      "id": "typer",
      "heading": "Vilka typer finns?",
      "paragraphs": [
        "Reningsverken är flest, men samrötningsanläggningarna gör mest gas. Gårdsanläggningarna ökar snabbast."
      ],
      "table": {
        "caption": "Biogasanläggningar per typ 2025",
        "head": [
          "Typ",
          "Antal",
          "GWh"
        ],
        "rows": [
          [
            "Avloppsreningsverk",
            "131",
            "721"
          ],
          [
            "Gårdsanläggningar",
            "119",
            "259"
          ],
          [
            "Deponier",
            "50",
            "105"
          ],
          [
            "Samrötningsanläggningar",
            "35",
            "1 436"
          ],
          [
            "Industrianläggningar",
            "8",
            "167"
          ]
        ]
      }
    },
    {
      "id": "fungerar",
      "heading": "Hur fungerar en biogasanläggning?",
      "paragraphs": [
        "Gödsel, matavfall eller avloppsslam pumpas in i en tät tank, rötkammaren. Där bryter mikroorganismer ner materialet utan syre och det bildas biogas. Gasen kan ge el och värme direkt eller renas till fordonsgas. Det som blir kvar, rötresten, används ofta som gödsel."
      ]
    },
    {
      "id": "lackor",
      "heading": "Var läcker en biogasanläggning metan?",
      "paragraphs": [
        "Mest från rötresten. I EgMets mätningar 2022–2024 kom ungefär 88 procent av utsläppen vid produktionsanläggningarna från hanteringen av rötrest, till exempel öppna lager och avvattning.",
        "Utsläppen motsvarade i genomsnitt 1,6 procent av metanproduktionen. Reningsverken låg på 3,0 procent och samrötningsanläggningarna på 0,9 procent. Vid uppgradering till fordonsgas var genomsnittet 0,40 procent."
      ],
      "links": [
        {
          "href": "/branscher/biogas",
          "label": "Läcksökning på biogasanläggningar"
        },
        {
          "href": "/blogg/metanlackage-biogas-kontrollpunkter",
          "label": "Kontrollpunkter på anläggningen"
        }
      ]
    },
    {
      "id": "risker",
      "heading": "Vilka är riskerna med biogas?",
      "paragraphs": [
        "Biogas är brandfarlig och kan explodera när den blandas med luft. Rågasen kan också innehålla svavelväte, som är giftigt. För klimatet är risken att metan läcker ut i stället för att användas."
      ]
    }
  ],
  "related": [
    {
      "href": "/branscher/biogas",
      "title": "Läcksökning på biogasanläggningar",
      "description": "Från rötkammare till uppgradering och rötrestlager."
    },
    {
      "href": "/branscher/reningsverk",
      "title": "Metan och lustgas på reningsverk",
      "description": "Mätning vid bassänger och slamhantering."
    },
    {
      "href": "/branscher/biogas#egmet",
      "title": "EgMet och oberoende mätning",
      "description": "Vad systemet kräver och när mätningen görs."
    },
    {
      "href": "/fakta/metangas",
      "title": "Fakta om metangas",
      "description": "Risker, lukt, uppkomst och klimatpåverkan."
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
      "href": "https://www.avfallsverige.se/aktuellt/nyheter/uppat-for-biogasen/",
      "title": "Avfall Sverige: biogasanläggningar per typ 2025"
    },
    {
      "href": "https://www.avfallsverige.se/media/py2bceix/statistikrapport-omga-ng-6-2022-2024.pdf",
      "title": "EgMet: mätresultat 2022–2024 (rapport 3:2026)"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
