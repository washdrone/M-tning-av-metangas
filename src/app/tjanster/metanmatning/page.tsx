import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/tjanster/metanmatning",
  "title": "Mäta metangas: med drönare, till fots och i gasbrunnar",
  "description": "Så mäter du metangas: laser från drönare, handinstrument till fots, mätning i gasbrunnar och gaskamera. Se vad varje metod visar och vad ni får.",
  "intro": "Hitta områden med förhöjda metanhalter och få underlag för nästa åtgärd. EcoDrone mäter metan med drönare, till fots och i gasbrunnar, för deponier, biogasanläggningar och industri. Vi söker läckor, följer upp åtgärder och beräknar utsläppsflöde i kg/h när mätförhållandena tillåter det.",
  "sections": [
    {
      "id": "hur",
      "heading": "Hur mäter man metangas?",
      "paragraphs": [
        "Man mäter halten i luften, halten i gassystemet eller mängden som släpps ut. Valet beror på frågan. Vill ni hitta en läcka räcker halten. Vill ni redovisa utsläppet behövs mängden i kilo per timme."
      ],
      "table": {
        "caption": "Fyra sätt att mäta metangas",
        "head": ["Metod", "Visar", "Passar för"],
        "rows": [
          ["Laser från drönare", "Var halten är förhöjd över stora ytor", "Deponier, ledningar, hela anläggningar"],
          ["Handinstrument till fots", "Exakt punkt för läckan", "Täckning, kopplingar, ventiler"],
          ["Mätning i gasbrunn och rör", "Hur mycket metan gasen innehåller", "Gassystem på deponier"],
          ["Gaskamera (OGI)", "Läckan som ett moln på bild", "Tankar, flänsar, tak på rötkammare"]
        ]
      },
      "links": [{ "href": "/fakta/metangas", "label": "Är metangas farligt?" }]
    },
    {
      "heading": "Vad behöver ni få svar på?",
      "paragraphs": [
        "En orienterande kartläggning och en beräkning av utsläppsmängd är olika uppdrag. Börja med det beslut ni behöver fatta, så kan mätområde och leverans avgränsas."
      ],
      "items": [
        "Lokalisera: var finns förhöjda halter som behöver kontrolleras närmare?",
        "Följa upp: har en åtgärd förändrat mätresultatet under jämförbara förhållanden?",
        "Kvantifiera: hur stort är utsläppet i kg/h?",
        "Rapportera: vilka underlag efterfrågas av er miljöansvariga eller rapportör?"
      ]
    },
    {
      "id": "utan-dronare",
      "heading": "Kan ni mäta metan utan drönare?",
      "paragraphs": [
        "Ja. Drönaren passar för stora ytor och svåråtkomliga delar. På marken kommer vi närmare och kan mäta inne i gassystemet. Ofta ger en kombination det säkraste svaret."
      ],
      "items": [
        "Drönare: överblick över hela deponin eller anläggningen.",
        "Till fots med handinstrument: hittar läckan i täckning, kopplingar och ventiler.",
        "I gasbrunnar och rör: visar vilka gashalter som finns i systemet.",
        "Handhållen OGI-kamera: gör läckan synlig på bild nära utrustningen."
      ]
    },
    {
      "heading": "Vad mäter sensorn – och vad beräknas?",
      "paragraphs": [
        "TDLAS betyder Tunable Diode Laser Absorption Spectroscopy och använder ljusabsorption för gasdetektion. Mätvärdets enhet beror på instrument och mätgeometri. En punktkoncentration och en koncentration integrerad längs laserstrålen ska inte tolkas som samma storhet.",
        "Ett koncentrationsvärde är inte ett utsläpp i kg/h. Kvantifiering kräver ett särskilt upplägg med exempelvis vinddata, bakgrundsmätning och en dokumenterad beräkning. Årsutsläpp kräver dessutom underlag om variation över tid och drift."
      ]
    },
    {
      "heading": "Vad får ni efter mätningen?",
      "paragraphs": [
        "Bestäm leveransen i offerten: en karta som visar var data samlats in, en lista över observationer och en rapport som förklarar metod och begränsningar. Om emissionsberäkning ingår ska den skiljas från de direkt uppmätta värdena."
      ],
      "items": [
        "Karta med parameter, enhet, datum och geografisk avgränsning.",
        "Observationslista som driftteamet kan använda för vidare kontroll.",
        "Redovisning av relevanta mätförhållanden och osäkerheter.",
        "Överenskomna digitala format för fortsatt bearbetning."
      ]
    },
    {
      "heading": "Vilka förutsättningar påverkar resultatet?",
      "paragraphs": [
        "Vind, bakgrundshalter, åtkomst, anläggningens drift och sensorns egenskaper påverkar vad mätningen kan visa. Platser som inte kan undersökas behöver framgå. Frånvaro av ett detekterat utslag bevisar inte att en anläggning är läckfri.",
        "Beskriv kända utsläppspunkter, områdets storlek, driftläge och säkerhetszoner inför planeringen. Kräver frågan kontroll nära utrustningen kompletterar vi med mätning från marken."
      ]
    },
    {
      "heading": "Vad påverkar pris och planering?",
      "paragraphs": [
        "Områdets storlek, antal mätpunkter, åtkomst, resor, önskade analyser och rapportformat påverkar uppdraget. Beskriv också om ni behöver ett enstaka mättillfälle eller återkommande uppföljning. Framförhållning och villkor vid olämpligt väder behöver framgå i förslaget."
      ]
    }
  ],
  "related": [
    {
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad kostar metanmätning?",
      "description": "Se vad som styr priset och hur ni jämför offerter."
    },
    {
      "href": "/tjanster/ogi-kamera",
      "title": "OGI-kamera på drönare",
      "description": "Gör gasläckor synliga på bild."
    },
    {
      "href": "/tjanster/leveranser",
      "title": "Rapport, karta och resultatlista",
      "description": "Välj ett underlag som fungerar för drift, uppföljning och rapportering."
    },
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Förstå skillnaden mellan detektion, koncentration och beräknat utsläppsflöde."
    },
    {
      "href": "/branscher/deponier",
      "title": "För deponier",
      "description": "Täckning, gasinsamling och uppföljning."
    },
    {
      "href": "/branscher/biogas",
      "title": "För biogas",
      "description": "Läcksökning och driftuppföljning."
    }
  ],
  "service": true,
  "interest": "metan",
  "faq": [
    {
      "question": "Behöver vi välja sensor innan kontakt?",
      "answer": "Nej. Beskriv vad ni vill veta och vad resultatet ska användas till. Metod och utrustning behöver väljas utifrån den frågan."
    },
    {
      "question": "Kan mätningen ge totalutsläpp?",
      "answer": "Det kräver separat kvantifiering och lämpliga mätförhållanden. Ange behovet av kg/h eller årsutsläpp redan i förfrågan; en koncentrationskarta räcker inte som sådant underlag."
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
