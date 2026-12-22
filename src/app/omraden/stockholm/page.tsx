import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden/stockholm",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "title": "Utsläppsmätning och metanmätning i Stockholm",
  "description": "Mätning av metan och lustgas på reningsverk, deponier och biogasanläggningar i Stockholms län. Med drönare, gaskamera och handinstrument.",
  "intro": "Två av landets tre största reningsverk ligger i Stockholms län, och de gör biogas av slammet. Här är reningsverk, bassänger och slam det mest naturliga att börja mäta på.",
  "image": "/branscher/reningsverk",
  "sections": [
    {
      "heading": "Reningsverken mäter lustgas",
      "paragraphs": [
        "Fyra reningsverk fick stöd från Klimatklivet i juni 2026 för att mäta lustgas. Tre av dem ligger i Stockholms län: Henriksdal, Käppala och Fors i Haninge. Lustgas värmer nästan 300 gånger mer än koldioxid, så små mängder märks i klimatbokslutet."
      ],
      "links": [
        {
          "href": "/branscher/reningsverk",
          "label": "Metan och lustgas på reningsverk"
        }
      ]
    },
    {
      "heading": "21 anläggningar med mycket gas",
      "paragraphs": [
        "Länet hade 21 biogasanläggningar 2025. De producerade 366 GWh, tredje mest i landet. Det är alltså få men stora anläggningar. Där lönar det sig att först få en översikt från luften och sedan gå nära de ställen som sticker ut."
      ]
    },
    {
      "heading": "Mäta nära flygplats och bebyggelse",
      "paragraphs": [
        "Stora delar av Stockholm ligger i kontrollerat luftrum kring flygplatserna. En drönarflygning kan därför kräva tillstånd och längre framförhållning.",
        "Går det inte att flyga mäter vi från marken. Gaskamera och handinstrument fungerar inomhus, i tunnlar och tätt intill processen."
      ],
      "links": [
        {
          "href": "/tjanster/metanmatning#utan-dronare",
          "label": "Så mäter vi utan drönare"
        }
      ]
    },
    {
      "heading": "När staden växer över gamla tippar",
      "paragraphs": [
        "Nya bostadsområden planeras ibland nära platser där avfall lagts för länge sedan. Då behöver kommunen eller byggherren veta om det finns gas kvar innan detaljplanen antas."
      ],
      "links": [
        {
          "href": "/branscher/deponier#bygga",
          "label": "Bygga nära en gammal deponi"
        }
      ]
    }
  ],
  "faqHeading": "Frågor om uppdrag i Stockholm",
  "faq": [
    {
      "question": "Kan ni mäta i ett reningsverk som ligger i berg?",
      "answer": "Ja, med handinstrument och handhållen gaskamera. Drönare används då bara utomhus, till exempel vid frånluft och utloppspunkter."
    }
  ],
  "related": [
    {
      "href": "/branscher/reningsverk",
      "title": "Metan och lustgas på reningsverk",
      "description": "Mätning vid bassänger och slamhantering."
    },
    {
      "href": "/branscher/deponier",
      "title": "Mätning på deponier",
      "description": "Hitta gasläckor i täckning, brunnar och ledningar."
    },
    {
      "href": "/tjanster/metanmatning",
      "title": "Så mäter vi metangas",
      "description": "Med drönare, till fots och i gasbrunnar."
    },
    {
      "href": "/omraden",
      "title": "Vi mäter i hela Sverige",
      "description": "Se län för län var anläggningarna finns."
    }
  ],
  "sources": [
    {
      "href": "https://www.naturvardsverket.se/om-oss/aktuellt/nyheter-och-pressmeddelanden/2026/juni/sveriges-tre-storsta-reningsverk-satsar-ska-minska-klimatutslappen-med-50-procent2/",
      "title": "Naturvårdsverket: stöd till lustgasmätning på reningsverk, juni 2026"
    },
    {
      "href": "https://www.energimyndigheten.se/nyhetsarkiv/2026/okad-biogasproduktion-i-sverige-under-2025/",
      "title": "Energimyndigheten: Ökad biogasproduktion i Sverige under 2025"
    },
    {
      "href": "https://bioenergitidningen.se/biogasproduktionen-okade-med-12-procent-2025/",
      "title": "Bioenergitidningen: anläggningar och produktion per län 2025"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
