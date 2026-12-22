import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/omraden/skane",
  "interest": "metan",
  "updated": "22 december 2026",
  "service": true,
  "title": "Metanmätning i Malmö, Helsingborg och Skåne",
  "description": "Vi hittar metanläckor på biogasanläggningar, deponier och gasnät i Skåne. Mätning i Malmö, Helsingborg, Lund, Kristianstad och övriga länet.",
  "intro": "Skåne producerar mest biogas i Sverige: 509 GWh vid 51 anläggningar under 2025. Länet har också stora deponier och kommunala gasnät. Vi mäter på alla tre.",
  "image": "/branscher/biogas",
  "sections": [
    {
      "heading": "Biogas från slätten",
      "paragraphs": [
        "Var femte kilowattimme svensk biogas kommer från Skåne. Råvaran är bland annat gödsel och rester från livsmedelsindustrin. De stora rötrestlagren är därför det första vi tittar på, eftersom de brukar släppa ut mest."
      ],
      "links": [
        {
          "href": "/fakta/biogasanlaggningar-sverige#lackor",
          "label": "Var biogasanläggningar läcker"
        }
      ]
    },
    {
      "heading": "Deponier nära havet",
      "paragraphs": [
        "Spillepeng i Malmö ligger direkt vid Öresund. Där samlas deponigasen in och används som energi, medan en del facklas bort. Det är ett typiskt läge i Skåne: öppet, plant och blåsigt.",
        "Vinden avgör om utsläppet går att beräkna i kilo per timme. För svag vind sprider gasen åt alla håll, för stark vind späder ut den. Vi väljer därför mätdag efter prognosen och kommer överens om en reservdag."
      ],
      "links": [
        {
          "href": "/branscher/deponier",
          "label": "Mätning på deponier"
        }
      ]
    },
    {
      "heading": "Gasnät i städerna",
      "paragraphs": [
        "Flera skånska städer har gasledningar i marken. Ett ledningsnät omfattas av EU:s metanförordning, som anger hur ofta läckor ska sökas och när de ska vara lagade. Vi kan söka längs stråk, vid stationer och över mark där en bil inte kommer fram."
      ],
      "links": [
        {
          "href": "/compliance/eu-metanforordning#gasnat",
          "label": "Regler för läcksökning på gasnät"
        }
      ]
    },
    {
      "heading": "Metan i berg och jord",
      "paragraphs": [
        "Ängelholms kommun har en särskild rutin för den som borrar eller gräver, eftersom metangas förekommer i marken. Gasvarnare ska användas. Ska ni bygga i ett sådant område kan vi mäta om gas tränger upp vid ytan och i brunnar."
      ]
    }
  ],
  "faqHeading": "Frågor om uppdrag i Skåne",
  "faq": [
    {
      "question": "Kan ni mäta på flera anläggningar samma vecka?",
      "answer": "Ja. Ligger anläggningarna nära varandra delar de på resan. Skriv alla adresser i förfrågan så planerar vi dem tillsammans."
    }
  ],
  "related": [
    {
      "href": "/branscher/biogas",
      "title": "Läcksökning på biogasanläggningar",
      "description": "Från rötkammare till uppgradering och rötrestlager."
    },
    {
      "href": "/branscher/deponier",
      "title": "Mätning på deponier",
      "description": "Hitta gasläckor i täckning, brunnar och ledningar."
    },
    {
      "href": "/branscher/biogas#egmet",
      "title": "EgMet och oberoende mätning",
      "description": "Vad systemet kräver och när mätningen görs."
    },
    {
      "href": "/omraden",
      "title": "Vi mäter i hela Sverige",
      "description": "Se län för län var anläggningarna finns."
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
      "href": "https://www.sysav.se/media/mdxbtgdt/miljörapport-2022-spillepeng.pdf",
      "title": "Sysav: miljörapport Spillepeng 2022"
    },
    {
      "href": "https://www.engelholm.se/bo-bygga-och-miljo/fastigheter-tomter-och-mark/forsiktighetsrutin-vid-borrning-och-markarbeten.html",
      "title": "Ängelholms kommun: försiktighetsrutin vid borrning och markarbeten"
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
