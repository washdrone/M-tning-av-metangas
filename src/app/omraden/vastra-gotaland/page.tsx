import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden/vastra-gotaland",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "title": "Metanmätning och emissionsmätning i Göteborg",
  "description": "Metanmätning, läcksökning och emissionsmätning i Göteborg och Västra Götaland. Vi utgår från Göteborg och mäter på deponier, biogas, reningsverk och industri.",
  "intro": "EcoDrone har sin bas i Göteborg. Härifrån når vi reningsverk, deponier, raffinaderier och gårdsanläggningar i länet utan långa resor.",
  "image": "/branscher/olja-gas",
  "sections": [
    {
      "heading": "Vad finns att mäta i länet?",
      "paragraphs": [
        "Västra Götaland har 52 biogasanläggningar, flest i landet. De gav 463 GWh under 2025, en ökning med 92 GWh på ett år. Till det kommer hamnen, raffinaderierna och den kemiska industrin på västkusten.",
        "I Göteborg ligger också Tagene, en av de deponier som redovisas i Naturvårdsverkets utsläppsregister."
      ]
    },
    {
      "id": "emissionsmatning",
      "heading": "Gör ni emissionsmätning i Göteborg?",
      "paragraphs": [
        "Ja. Diffusa utsläpp från ytor, tankar, bassänger och läckor mäter vi själva. Ska mätningen göras i en skorsten av ett ackrediterat laboratorium tar vi in ett som partner."
      ],
      "links": [
        {
          "href": "/tjanster/utslappsmating-dronare",
          "label": "Emissionsmätning: skorsten eller diffusa utsläpp"
        },
        {
          "href": "/blogg/vad-kostar-metanmatning-dronare",
          "label": "Vad kostar metanmätning?"
        }
      ]
    },
    {
      "heading": "Lustgas från reningsverk",
      "paragraphs": [
        "Ryaverket i Göteborg fick 540 000 kronor från Klimatklivet i juni 2026 för instrument som mäter lustgas. Det visar vart kraven är på väg: utsläppen ska mätas, inte bara beräknas.",
        "En fast givare följer en bassäng över tid. En mätning med drönare visar i stället vilka delar av hela verket som släpper ut mest. De två metoderna kompletterar varandra."
      ],
      "links": [
        {
          "href": "/branscher/reningsverk",
          "label": "Så mäter vi på reningsverk"
        }
      ]
    },
    {
      "heading": "Gas i marken vid byggen",
      "paragraphs": [
        "Uddevalla kommun har hittat metangas i marken längs Bäveån. Kommunen skriver att gasen finns naturligt i mark som varit gammal sjöbotten.",
        "Vi kan mäta gas i brunnar, rör och vid markytan. Geoteknisk undersökning och bedömning av grundläggning görs av andra konsulter."
      ]
    },
    {
      "heading": "Skaraborgs biogas",
      "paragraphs": [
        "Kring Lidköping och Götene finns både stora biogasanläggningar och gårdar som rötar gödsel. För en gård räcker det ofta att söka läckor vid tak, ventiler och rötrestlager. En större anläggning behöver ibland även utsläppet i kilo per timme."
      ],
      "links": [
        {
          "href": "/branscher/biogas",
          "label": "Läcksökning på biogasanläggningar"
        }
      ]
    }
  ],
  "faqHeading": "Frågor om uppdrag i Västra Götaland",
  "faq": [
    {
      "question": "Mäter ni på raffinaderier och i hamnar?",
      "answer": "Ja. Vi söker gasläckor vid ventiler, flänsar och tankar med gaskamera och laser. Säkerhetszoner, tillstånd och krav på utrustning stäms av med anläggningen innan besöket."
    }
  ],
  "related": [
    {
      "href": "/branscher/olja-gas",
      "title": "Olja, gas och raffinaderier",
      "description": "Läcksökning vid ventiler, flänsar och tankar."
    },
    {
      "href": "/branscher/reningsverk",
      "title": "Metan och lustgas på reningsverk",
      "description": "Mätning vid bassänger och slamhantering."
    },
    {
      "href": "/branscher/biogas",
      "title": "Läcksökning på biogasanläggningar",
      "description": "Från rötkammare till uppgradering och rötrestlager."
    },
    {
      "href": "/omraden",
      "title": "Vi mäter i hela Sverige",
      "description": "Se län för län var anläggningarna finns."
    }
  ],
  "sources": [
    {
      "href": "https://bioenergitidningen.se/biogasproduktionen-okade-med-12-procent-2025/",
      "title": "Bioenergitidningen: anläggningar och produktion per län 2025"
    },
    {
      "href": "https://www.energimyndigheten.se/nyhetsarkiv/2026/okad-biogasproduktion-i-sverige-under-2025/",
      "title": "Energimyndigheten: Ökad biogasproduktion i Sverige under 2025"
    },
    {
      "href": "https://www.naturvardsverket.se/om-oss/aktuellt/nyheter-och-pressmeddelanden/2026/juni/sveriges-tre-storsta-reningsverk-satsar-ska-minska-klimatutslappen-med-50-procent2/",
      "title": "Naturvårdsverket: stöd till lustgasmätning på reningsverk, juni 2026"
    },
    {
      "href": "https://www.uddevalla.se/bygga-bo-och-miljo/uddevalla-vaxer-byggprojekt/skredsakring-langs-bavean/metangas-i-marken-utmed-bavean.html",
      "title": "Uddevalla kommun: metangas i marken utmed Bäveån"
    },
    {
      "href": "https://utslappisiffror.naturvardsverket.se/en/Search/Plant-page/?pid=1716",
      "title": "Utsläpp i siffror: Tagene avfallsanläggning"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
