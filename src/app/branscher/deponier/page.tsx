import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/branscher/deponier",
  "title": "Metanmätning på deponier med drönare",
  "description": "Kartlägg förhöjda metanhalter på deponier. Få kartor och rapport för kontroll och uppföljning. Beskriv er anläggning för ett anpassat mätupplägg.",
  "intro": "Få en bild av var metanhalterna är förhöjda över deponin. EcoDrone mäter med drönare, till fots och i gasbrunnar, och redovisar resultatet i kartor och rapport. Upplägget anpassas efter om ni vill undersöka misstänkta läckor, följa upp åtgärder eller ta fram underlag för fortsatt utsläppsbedömning.",
  "updated": "22 december 2026",
  "sections": [
    {
      "heading": "Välj områden för närmare kontroll",
      "paragraphs": [
        "Kartläggningen kan ge miljö- och driftansvariga underlag för att prioritera kontroll av täckning, brunnar och gasinsamling. Koppla observationerna till anläggningens karta och aktuella driftläge. Förhöjd koncentration visar inte ensam vilken konstruktion som orsakar utsläppet."
      ],
      "items": [
        "Undersök områden med misstänkt gasläckage.",
        "Dokumentera ett mättillfälle före en planerad åtgärd.",
        "Följ upp förändringar i täckning eller gasinsamling.",
        "Identifiera var kompletterande kontroll behövs."
      ]
    },
    {
      "heading": "Vilken metod passar för att mäta utsläpp från en deponi?",
      "paragraphs": [
        "Det beror på om ni vill hitta läckor eller veta hur mycket som släpps ut. Avfall Sverige räknar drönarbaserad plymmätning till de två mest tillämpbara metoderna i Sverige för att räkna fram utsläppet från en deponi. Den andra är spårgasmätning.",
        "EcoDrone kartlägger var halterna är förhöjda och beräknar utsläppet i kg/h när mätförhållandena tillåter det."
      ]
    },
    {
      "heading": "Vad ska mätas på en deponi enligt reglerna?",
      "paragraphs": [
        "Deponigas ska mätas under hela den aktiva fasen, alltså både under drift och efterbehandling. Naturvårdsverkets föreskrifter anger hur ofta. Ert tillstånd kan ställa fler krav.",
        "En drönarmätning ersätter inte dessa mätningar. Den visar det som läcker ut vid sidan av gassystemet."
      ],
      "items": [
        "Varje månad: uttaget av metan, koldioxid och syre.",
        "Var sjätte månad: hur effektivt gasutvinningssystemet är."
      ]
    },
    {
      "id": "fackla",
      "heading": "Gasfacklan brinner dåligt. Finns det gas kvar?",
      "paragraphs": [
        "Ta reda på det innan ni byter eller stänger gassystemet. En fackla som brinner dåligt betyder inte säkert att gasen är slut. Luft kan ha läckt in i deponin och spätt ut gasen, eller så kan en brunn eller ledning vara skadad.",
        "EcoDrone mäter gashalter i brunnar och rör och söker läckor över deponins yta. Tillsammans med flödesdata från ert gassystem ger det ett underlag för beslutet. Bildas det för lite gas för att samla in kan metanoxidation vara ett alternativ: bakterier i täckskiktet omvandlar då metan till koldioxid."
      ],
      "items": [
        "Metan, koldioxid och syre i varje brunn. Mycket syre tyder på att luft läcker in.",
        "Gasflödet från brunnarna till facklan.",
        "Läckor i täckning, brunnar och ledningar.",
        "Flera mättillfällen, eftersom utsläppen varierar med bland annat väder."
      ]
    },
    {
      "id": "bygga",
      "heading": "Ska ni bygga nära en gammal deponi?",
      "paragraphs": [
        "Undersök deponigasen tidigt. Gasen kan röra sig utanför deponin, till exempel längs ledningsgravar, och samlas i brunnar och dåligt ventilerade utrymmen. Metan kan explodera och gasen kan orsaka kvävning.",
        "EcoDrone kan mäta gas vid markytan, i brunnar och i gasrör som redan finns i marken. Riskbedömningen för bygget görs av en miljökonsult eller geotekniker i dialog med kommunen. Statens geotekniska institut avråder normalt från bostäder på en deponi."
      ]
    },
    {
      "heading": "Vad ska kartan och rapporten visa?",
      "paragraphs": [
        "Begär en karta med mätområde, mätstråk, parameter och enhet. Observationer bör kunna kopplas till en kontrollista med läge och föreslaget nästa undersökningssteg. Rapporten behöver också visa datum, vindförhållanden och vilka delar som inte kunde mätas.",
        "Om syftet är att uppskatta ett totalutsläpp krävs ett separat kvantifieringsupplägg. En karta över koncentration kan inte ensam användas som karta över ytflöde eller som årsutsläpp."
      ]
    },
    {
      "heading": "Förbered underlaget inför offert",
      "paragraphs": [
        "Beskriv deponins yta, terräng och vilka delar som är aktiva eller sluttäckta. Bifoga eller erbjud en anläggningskarta i den fortsatta kontakten. Uppgifter om brunnar, gasuttag, kända problemområden och planerade arbeten hjälper till att avgränsa uppdraget."
      ],
      "items": [
        "Anläggningens plats och ungefärliga yta.",
        "Vad ni vill undersöka och vilket beslut resultatet ska stödja.",
        "Aktuellt driftläge, gasinsamling och kända avvikelser.",
        "Tillståndsvillkor eller kontrollprogram som leveransen ska förhålla sig till."
      ]
    },
    {
      "heading": "Mätunderlag för tillsyn och uppföljning",
      "paragraphs": [
        "Utgå från anläggningens tillstånd och kontrollprogram när rapportens innehåll bestäms. Mätunderlag är en del av dokumentationen; det innebär inte automatiskt att en komplett miljörapport eller myndighetsgodkännande ingår.",
        "Vid återbesök behöver skillnader i väder, drift och mätområde redovisas. Det gör det lättare att bedöma om en skillnad kan knytas till en åtgärd eller om fler mättillfällen behövs."
      ]
    }
  ],
  "related": [
    {
      "href": "/fakta/deponigas",
      "title": "Vad är en deponi och deponigas?",
      "description": "Hur gasen bildas, riskerna och vem som ansvarar."
    },
    {
      "href": "/tjanster/metanmatning",
      "title": "Metanmätning med drönare",
      "description": "Kartlägg metan och planera vidare kontroll."
    },
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Förstå skillnaden mellan detektion, koncentration och beräknat utsläppsflöde."
    },
    {
      "href": "/tjanster/leveranser",
      "title": "Rapport, karta och resultatlista",
      "description": "Välj ett underlag som fungerar för drift, uppföljning och rapportering."
    },
    {
      "href": "/case",
      "title": "Illustrativa exempeluppdrag",
      "description": "Se hur en deponifråga kan avgränsas."
    }
  ],
  "service": true,
  "interest": "deponi",
  "cta": "Begär mätupplägg för er deponi",
  "sources": [
    {
      "href": "https://www.avfallsverige.se/rapporter-utveckling/rapporter/202412matning-av-ytemissioner-fran-avfallsanlaggningar/",
      "title": "Avfall Sverige, rapport 2024:12: Mätning av ytemissioner från avfallsanläggningar"
    },
    {
      "href": "https://lagen.nu/nfs/2004:10",
      "title": "Naturvårdsverkets föreskrifter NFS 2004:10, 42 §"
    },
    {
      "href": "https://www.sgi.se/vara-expertomraden/fororenade-omraden/deponier",
      "title": "Statens geotekniska institut: Deponier"
    },
    {
      "href": "https://www.sysav.se/media/pr1iyt4a/m%C3%A4tmetoder-f%C3%B6r-ytemissioner-av-deponigas.pdf",
      "title": "Mätmetoder för ytemissioner av deponigas, fallstudie på Filborna (PDF)"
    },
    {
      "href": "https://www.lu.se/lup/publication/8626185",
      "title": "Lunds universitet: Deponigas, mätmetoder och passiva gashanteringssystem"
    },
    {
      "href": "https://data.riksdagen.se/dokument/sfs-2001-512.text",
      "title": "Förordning (2001:512) om deponering av avfall, 30 §"
    }
  ],
  "faq": [
    {
      "question": "Hur hittar man metanläckor på en deponi?",
      "answer": "Börja med en översikt från drönare som visar var halterna är förhöjda. Gå sedan över de områdena till fots med handinstrument för att hitta orsaken, till exempel i täckningen eller vid en gasbrunn. EcoDrone gör båda delarna."
    },
    {
      "question": "Kan hela deponin undersökas?",
      "answer": "Mätområdet bestäms utifrån yta, terräng, åtkomst och flygförutsättningar. Begränsningar ska framgå av mätplanen."
    },
    {
      "question": "Kan resultaten användas i miljörapporten?",
      "answer": "Det beror på vilka uppgifter ni ska redovisa och hur mätningen är genomförd. Ange tillståndsvillkor och önskat rapporteringsändamål före beställning."
    }
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
