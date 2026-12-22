import { BuyerPage, buyerMetadata, type BuyerContent } from '@/components/BuyerPage'

const page: BuyerContent = {
  "path": "/branscher/deponier",
  "title": "Metanmätning på deponi: läckor och utsläpp",
  "description": "Metanmätning på deponi: vi hittar läckor i täckning, slänter och brunnar och räknar fram utsläppet. Se arbetsgång, pris och checklista.",
  "intro": "Var läcker metan ut från deponin, och hur mycket är det? EcoDrone söker av hela ytan, går över misstänkta punkter till fots och mäter i gasbrunnarna. Ni får en karta, en läcklista och en rapport för både drift och tillsyn.",
  "updated": "22 december 2026",
  "sections": [
    {
      "heading": "Var läcker en deponi?",
      "paragraphs": [
        "Gasen tar den lättaste vägen ut: genom sprickor och där materialet är mer genomsläppligt. Läckorna kan vara små till ytan. Mäter man bara i utvalda punkter kan resultatet bli fel åt båda håll, beroende på om punkten råkar hamna på en läcka. Därför söker vi av hela ytan först."
      ],
      "items": [
        "Sprickor och tunna partier i täckningen.",
        "Gasbrunnar, genomföringar och kopplingar.",
        "Ledningar mellan brunnar och fläktstation.",
        "Slänter och kanter mellan aktiv och sluttäckt del."
      ]
    },
    {
      "heading": "Hur går mätningen till?",
      "paragraphs": [
        "Vi börjar brett och slutar exakt. Drönaren visar områdena, handinstrumentet visar punkten och brunnsmätningen visar hur gassystemet mår."
      ],
      "table": {
        "caption": "Tre steg på en deponi",
        "head": [
          "Steg",
          "Vad vi gör",
          "Svaret ni får"
        ],
        "rows": [
          [
            "1. Från luften",
            "Laser från drönare över hela ytan",
            "Karta med förhöjda halter"
          ],
          [
            "2. På marken",
            "Går över områdena med handinstrument",
            "Exakt läckpunkt och trolig orsak"
          ],
          [
            "3. I gassystemet",
            "Mäter metan, koldioxid och syre i brunnar",
            "Om gasen är bra eller utspädd av luft"
          ]
        ]
      }
    },
    {
      "heading": "Vilken metod passar för att mäta utsläpp från en deponi?",
      "paragraphs": [
        "Ska ni hitta läckor räcker laser och handinstrument. Ska ni veta hur mycket deponin släpper ut behövs en metod som fångar hela utsläppet. Avfall Sverige räknar drönarbaserad plymmätning till de två mest tillämpbara i Sverige. Den andra är spårgasmätning.",
        "EcoDrone gör plymmätning och redovisar utsläppet i kg per timme när vind och terräng tillåter det."
      ],
      "links": [
        {
          "href": "/tjanster/plymmating",
          "label": "Så fungerar plymmätning"
        }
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
      "heading": "Vad får ni?",
      "paragraphs": [
        "Ett underlag som går att arbeta efter. Driften får kartan och listan. Miljöansvarig får rapporten."
      ],
      "items": [
        "Karta med mätt yta och förhöjda halter.",
        "Läcklista med plats, halt och trolig orsak.",
        "Rapport med metod, väder, osäkerhet och kalibreringsintyg.",
        "Utsläpp i kg per timme när kvantifiering ingår."
      ],
      "links": [
        {
          "href": "/tjanster/leveranser",
          "label": "Se innehållet i rapporten"
        }
      ]
    },
    {
      "id": "karta",
      "heading": "Hur använder ni metankartan?",
      "paragraphs": [
        "Som en arbetslista för täckning och gasinsamling. En hotspot är en plats där vi mätte förhöjd halt. Den är inte ett bevis på att täckningen är skadad, så varje punkt får en egen kontroll.",
        "Börja inte bara med kartans rödaste färg. Jämför med var brunnar och ledningar ligger och var ni har grävt nyligen."
      ],
      "items": [
        "Ge varje punkt ett nummer och en plats som går att hitta igen.",
        "Skriv vilken kontroll som behövs och vem som gör den.",
        "Anteckna vad ni hittade, vad ni åtgärdade och datum.",
        "Bestäm vilka punkter som ska mätas igen."
      ],
      "links": [
        {
          "href": "/blogg/lasa-metanrapport-karta-resultat",
          "label": "Så läser du en metanrapport"
        }
      ]
    },
    {
      "heading": "Vad ska stå i beställningen?",
      "paragraphs": [
        "Skicka gärna en karta där brunnar, ledningar och byggnader är utmärkta. Skriv datum på kartan, så att ingen går efter en gammal ritning. Saknar ni något tar vi det i samtalet."
      ],
      "items": [
        "Var deponin ligger och hur stor den är.",
        "Vilka delar som är aktiva, tillfälligt täckta och sluttäckta.",
        "Gasbrunnar, fackla, motor och arbeten som gjorts nyligen.",
        "Om ni vill ha läckorna, utsläppet i kg per timme eller båda.",
        "Vad resultatet ska användas till, och av vem."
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
      "href": "/fakta/deponigas",
      "title": "Vad är en deponi och deponigas?",
      "description": "Hur gasen bildas, riskerna och vem som ansvarar."
    },
    {
      "href": "/tjanster/metanmatning-dronare",
      "title": "Metanmätning med drönare",
      "description": "Så går flygningen till, och när vi mäter från marken."
    },
    {
      "href": "/blogg/vad-kostar-metanmatning-dronare",
      "title": "Vad kostar metanmätning?",
      "description": "Se vad som styr priset och hur ni jämför offerter."
    },
    {
      "href": "/fakta/valja-matforetag",
      "title": "Så väljer ni mätföretag",
      "description": "Laboratorium, mätkonsult eller drönare: vem gör vad?"
    },
    {
      "href": "/tjanster/metodik",
      "title": "Metod och mätosäkerhet",
      "description": "Så går vi från mätvärde till resultat."
    }
  ],
  "service": true,
  "interest": "deponi",
  "cta": "Begär offert för er deponi",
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
    },
    {
      "href": "https://www.epa.gov/lmop/basic-information-about-landfill-gas",
      "title": "US EPA: Basic Information about Landfill Gas"
    }
  ],
  "faq": [
    {
      "question": "Hur hittar man metanläckor på en deponi?",
      "answer": "Sök först av hela ytan för att se var halterna är förhöjda. Gå sedan över de områdena till fots med handinstrument för att hitta orsaken, till exempel i täckningen eller vid en gasbrunn. EcoDrone gör båda delarna."
    },
    {
      "question": "Kan ni mäta på en nedlagd deponi?",
      "answer": "Ja. Vi mäter vid markytan, i brunnar som finns kvar och i gasrör som redan sitter i marken."
    },
    {
      "question": "Kan resultaten användas i miljörapporten?",
      "answer": "Ja, som underlag för det ni redovisar om diffusa utsläpp. Skicka med tillståndsvillkoret så lägger vi upp mätningen efter det."
    },
    {
      "question": "Kan kartan visa exakt var täckningen är skadad?",
      "answer": "Inte ensam. Den visar var halten är förhöjd. Orsaken hittar vi på marken, med handinstrument vid punkten."
    },
    {
      "question": "Behöver hela deponin mätas?",
      "answer": "Nej. Vill ni följa upp en slänt eller en lagning räcker den delen. Vill ni veta var deponin läcker behöver hela ytan med."
    }
  ],
  "facts": [
    [
      "Gör",
      "Läcksökning, kvantifiering och mätning i gassystemet"
    ],
    [
      "Deponier",
      "Aktiva, sluttäckta och gamla kommunala"
    ],
    [
      "Metoder",
      "Laser från drönare, handinstrument, mätning i brunn och rör, plymmätning"
    ],
    [
      "Ni får",
      "Karta, läcklista och rapport med kalibreringsintyg"
    ],
    [
      "Pris",
      "Läcksökning från 25 000 kr, med kg per timme från 50 000 kr. Moms och resa tillkommer"
    ],
    [
      "Område",
      "Hela Sverige"
    ]
  ]
}

export const metadata = buyerMetadata(page)

export default function Page() { return <BuyerPage page={page} /> }
