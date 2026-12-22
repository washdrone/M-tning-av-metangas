import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/fakta/deponigas",
  "title": "Vad är en deponi och hur bildas deponigas?",
  "description": "En deponi är en plats där avfall läggs för gott. Läs hur deponigas bildas, vilka risker den ger och vem som ansvarar för gamla soptippar.",
  "intro": "En deponi är en plats där avfall förvaras för gott, det som förr kallades soptipp. När gammalt organiskt avfall bryts ner utan syre bildas deponigas, som mest består av metan och koldioxid.",
  "image": "/branscher/deponier",
  "cta": "Fråga om mätning på deponi",
  "interest": "metan",
  "updated": "22 december 2026",
  "sections": [
    {
      "id": "deponi",
      "heading": "Vad betyder deponi?",
      "paragraphs": [
        "Deponi är det formella ordet för en anläggning där avfall slutförvaras på eller i marken. Reglerna skiljer på tre slag: deponi för inert avfall, för icke-farligt avfall och för farligt avfall.",
        "Kortare lagring räknas inte som deponi, till exempel avfall som väntar på återvinning i mindre än tre år."
      ]
    },
    {
      "id": "deponigas",
      "heading": "Vad är deponigas?",
      "paragraphs": [
        "Deponigas är den gas som bildas inne i avfallet. Metan och koldioxid dominerar. På 50 svenska deponier samlades gasen in och räknades som biogasproduktion under 2025. Tillsammans gav de 105 GWh."
      ]
    },
    {
      "id": "hur-lange",
      "heading": "Varför bildas det gas fast tippen är stängd?",
      "paragraphs": [
        "Nedbrytningen fortsätter så länge det finns organiskt material kvar. Organiskt avfall har inte fått deponeras i Sverige sedan 2005, så gasmängden sjunker med tiden. Gamla tippar kan ändå ge gas långt efter att de stängts.",
        "När gasen minskar brinner facklan sämre. Då behöver ägaren veta om gassystemet fortfarande gör nytta."
      ],
      "links": [
        {
          "href": "/branscher/deponier#fackla",
          "label": "Gasfacklan brinner dåligt: vad ska mätas?"
        }
      ]
    },
    {
      "id": "risker",
      "heading": "Vilka risker ger deponigas?",
      "paragraphs": [
        "Gasen kan kväva och den kan explodera i vissa blandningar med luft. Den kan också röra sig genom ledningsgravar och genomsläpplig jord och samlas i brunnar eller byggnader en bit från själva deponin. Därför avråder Statens geotekniska institut i normalfallet från bostäder på gamla deponier."
      ]
    },
    {
      "id": "antal",
      "heading": "Hur många nedlagda deponier finns det?",
      "paragraphs": [
        "Naturvårdsverket bedömer att det finns flera tusen. Någon samlad nationell lista finns inte, men varje kommun ska redovisa sina nedlagda deponier i avfallsplanen. Gotland har till exempel 56 kända."
      ]
    },
    {
      "id": "ansvar",
      "heading": "Vem ansvarar för gasen på en gammal soptipp?",
      "paragraphs": [
        "Kommunen ska ange och riskklassa de nedlagda deponierna. Tillsynen ligger hos kommunen eller länsstyrelsen beroende på vilket avfall som lagts där. Ansvaret för åtgärder avgörs från fall till fall och är en juridisk fråga.",
        "Oavsett vem som ansvarar börjar arbetet med samma uppgift: finns det gas, var kommer den ut och hur mycket är det?"
      ]
    }
  ],
  "related": [
    {
      "href": "/branscher/deponier",
      "title": "Mätning på deponier",
      "description": "Hitta gasläckor i täckning, brunnar och ledningar."
    },
    {
      "href": "/fakta/metangas",
      "title": "Fakta om metangas",
      "description": "Risker, lukt, uppkomst och klimatpåverkan."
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
    }
  ],
  "sources": [
    {
      "href": "https://www.sgi.se/vara-expertomraden/fororenade-omraden/deponier",
      "title": "Statens geotekniska institut: deponier"
    },
    {
      "href": "https://www.naturvardsverket.se/vagledning-och-stod/avfall/tillsyn-over-nedlagda-deponier-och-forvaringsfall/att-inventera-och-atgarda-nedlagda-deponier/",
      "title": "Naturvårdsverket: att inventera och åtgärda nedlagda deponier"
    },
    {
      "href": "https://www.avfallsverige.se/aktuellt/nyheter/uppat-for-biogasen/",
      "title": "Avfall Sverige: biogasanläggningar per typ 2025"
    },
    {
      "href": "https://gotland.se/bygga-bo-och-miljo/avfall-och-atervinning/nedlagda-deponier",
      "title": "Region Gotland: nedlagda deponier"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
