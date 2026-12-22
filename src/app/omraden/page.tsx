import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden",
  "title": "Metanmätning i hela Sverige",
  "description": "EcoDrone mäter metan och andra utsläpp i alla 21 län, från Skåne till Norrbotten. Se var anläggningarna finns och hur ett uppdrag går till.",
  "intro": "EcoDrone tar uppdrag i hela Sverige. Vi utgår från Göteborg och reser till anläggningen med den utrustning som uppdraget kräver.",
  "image": "/branscher/olja-gas",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "sections": [
    {
      "heading": "Vilka län arbetar ni i?",
      "paragraphs": [
        "Alla. Sex län har egna sidor eftersom mer än hälften av landets biogasanläggningar finns där. Uppdrag i övriga län planeras på samma sätt."
      ],
      "links": [
        {
          "href": "/omraden/vastra-gotaland",
          "label": "Västra Götaland"
        },
        {
          "href": "/omraden/skane",
          "label": "Skåne"
        },
        {
          "href": "/omraden/stockholm",
          "label": "Stockholm"
        },
        {
          "href": "/omraden/ostergotland",
          "label": "Östergötland"
        },
        {
          "href": "/omraden/kalmar",
          "label": "Kalmar län"
        },
        {
          "href": "/omraden/jonkoping",
          "label": "Jönköpings län"
        }
      ]
    },
    {
      "heading": "Mellersta och norra Sverige",
      "paragraphs": [
        "Gävleborg, Dalarna, Västernorrland, Jämtland, Västerbotten och Norrbotten har tillsammans 60 biogasanläggningar. Avstånden är långa. Därför är det klokt att samla flera mätpunkter, eller flera kommuner, i samma resa.",
        "På vintern kan snö och is täcka ytan på en deponi. Mätningen planeras då till barmark eller läggs på anläggningsdelar som är åtkomliga."
      ]
    },
    {
      "heading": "Södra och västra Sverige",
      "paragraphs": [
        "Halland, Blekinge och Kronoberg har 36 biogasanläggningar, många med gödsel från lantbruk. Gotland har tre anläggningar och 56 kända nedlagda deponier. Uppdrag på Gotland behöver planeras efter färjan."
      ]
    },
    {
      "heading": "Mälardalen, Örebro och Värmland",
      "paragraphs": [
        "Uppsala, Södermanland, Västmanland, Örebro och Värmland har 56 biogasanläggningar. Här finns ofta reningsverk, deponi och biogasproduktion nära varandra, vilket gör det möjligt att mäta flera saker vid samma besök."
      ]
    },
    {
      "heading": "Så planeras ett uppdrag långt bort",
      "paragraphs": [
        "Vi bestämmer mätområde och metod innan vi åker. Då kommer rätt sensor med från början."
      ],
      "items": [
        "Ni skickar adress, karta och den fråga ni vill ha svar på.",
        "Vi kontrollerar luftrum och tillstånd för platsen.",
        "Vi väljer dag efter vind och nederbörd.",
        "Drönare, gaskamera och handinstrument används efter behov."
      ]
    }
  ],
  "related": [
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
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad styr priset?",
      "description": "Så jämför ni offerter på metanmätning."
    },
    {
      "href": "/kontakt",
      "title": "Skicka en förfrågan",
      "description": "Ange ort och typ av anläggning."
    }
  ],
  "sources": [
    {
      "href": "https://bioenergitidningen.se/biogasproduktionen-okade-med-12-procent-2025/",
      "title": "Bioenergitidningen: anläggningar och produktion per län 2025"
    },
    {
      "href": "https://gotland.se/bygga-bo-och-miljo/avfall-och-atervinning/nedlagda-deponier",
      "title": "Region Gotland: nedlagda deponier"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
