# EcoDrone Sverige AB – Webbplats

## Grundregel: Aldrig gissa eller anta

**All fakta som anges på webbplatsen ska vara verifierbar från säkra källor.** Gissa aldrig om:

- Utrustning (drönare, sensorer, kameror) – ange aldrig specifika märken, modeller eller tekniska specifikationer om de inte är bekräftade av företaget
- Certifieringar och tillstånd – ange aldrig specifika certifieringsnivåer (A2, STS etc.) om de inte är bekräftade
- Kundnamn och referensprojekt – nämn aldrig specifika företagsnamn utan uttryckligt godkännande
- Kapacitet och leveranstider – ange aldrig specifika siffror (hektar/dag, antal dagar) om de inte är bekräftade
- Försäkringar och ackrediteringar – gör inga påståenden utan bekräftelse

Om du inte kan verifiera en uppgift: fråga användaren istället för att gissa.

## Teknik

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Struktur

- `src/app/` – sidorna (Next.js App Router)
- `src/components/` – delade komponenter
- `src/content-config.ts` – content-taxonomi, topic clusters, kvalitetsregler och intern länkningslogik

## Contentregler

Följ alltid `src/content-config.ts` vid skapande av nytt innehåll. Nyckelregler:

1. **Sidtyper**: money-page, compliance-page, industry-page, authority-article, methodology-page, glossary-term, hub-page, company-page
2. **Minimilängd**: Se `contentRules.minimumWordCount` per sidtyp
3. **AEO-struktur**: H2 som frågor, bold first-sentence, definition-first-öppningar
4. **Förbjudet**: thin content, generiska öppningar, duplicering, svaga ankartexter
5. **Entity-disciplin**: "EcoDrone" i löptext, "EcoDrone Sverige AB" i schema/juridisk kontext
6. **Schema**: Alla `areaServed` ska använda `name: 'Sweden'`. Author-typ ska vara `Organization` (inte Person) för redaktionellt innehåll.
7. **Intern länkning**: Använd `RelatedContent`-komponenten. Hämta relationer från `content-config.ts`.
8. **Bloggregler**: Inga blogginlägg som duplicerar compliance- eller tjänstesidor. Varje artikel ska ha unikt djup och perspektiv.

## Beslut (22 december 2026)

- Bekräftad mätförmåga: metan med laser (TDLAS), OGI-kamera, kvantifiering i kg/h, lustgas, VOC, H₂S, NH₃, CO₂, CO, SO₂, NO₂/NOx, partiklar (PM2.5 och PM10), SF₆ med OGI-kamera och kalibreringsintyg i rapporten. Mätning görs även utan drönare: till fots med handinstrument, i gasbrunnar och rör, och med handhållen OGI-kamera.
- EcoDrone har FID för metan (bekräftat 22 december 2026). Det betyder inte att EcoDrone står på EgMet-listan.
- Priser: skriv bara frånpris, aldrig spann. Läcksökning av metan från 25 000 kr, med kvantifiering i kg/h från 50 000 kr, exklusive moms och resa. Lova inte vad som ingår (22 december 2026).
- Ej bekräftat, skriv inte: andra priser, detektionsgränser, mätosäkerhet i siffror, kundreferenser och mätning enligt EgMets handbok.
- Bolagsuppgifter fylls i via `COMPANY` i `src/site-config.ts` först när bolaget är beslutat.
- EcoDrone tar uppdrag i hela Sverige. Länssidor (`/omraden/<län>`) byggs på egna, källbelagda uppgifter om länets anläggningar. Skriv aldrig att en anläggning är kund. Ingen sida per ort: Google Ads visar ingen mätbar sökvolym på tjänst + ort (mätt 22 december 2026).
- Två spår: A marknaden (ord utan drönare, minst hälften) och B nischen (drönare och metod). Tjänstesidor börjar med tjänsten. Drönarsidan är `/tjanster/metanmatning-dronare`. Låst lista: 30 sökord (23 A, 7 B) och 14 AI-frågor (10 A, 4 B), 22 december 2026.
- En sida per sökord: `/` metanmätning · `/tjanster/metanmatning-dronare` metanmätning drönare, läcksökning drönare · `/tjanster/metanmatning` mäta metangas · `/branscher/deponier` metanmätning deponi, deponigas mätning · `/branscher/biogas` metanmätning biogasanläggning, läcksökning biogas, egmet · `/branscher/reningsverk` lustgasmätning och metanutsläpp reningsverk · `/tjanster/ldar-inspektion` LDAR läcksökning, läcksökning gas industri · `/tjanster/utslappsmating-dronare` utsläppsmätning luft, periodisk utsläppsmätning, emissionsmätning, utsläppsmätning drönare · `/tjanster/plymmating` plymmätning · `/tjanster/ogi-kamera` OGI-kamera, gaskamera · `/tjanster/gasdetektion` gasmätning drönare · `/tjanster/luftkvalitet` luftmätning · `/blogg/vad-kostar-metanmatning-dronare` vad kostar metanmätning, emissionsmätning pris · `/omraden/vastra-gotaland` metanmätning och emissionsmätning göteborg.
- Startsidans titel backas till "Metanmätning med drönare: deponi, biogas, reningsverk" om ingen av våra sidor är topp 3 på "metanmätning drönare" den 19 januari 2027.
- Skorsten: partner med ackrediterat laboratorium är planerat men inte klart. Skriv det inte förrän det är bekräftat. Hi-Flow och qOGI är inte bekräftade.
- Efter publicering: `node scripts/indexnow.mjs <sökvägar>`. Sätt nytt datum i `sitemap.ts` bara för sidor som ändrats.
- Google-frågor som besvaras på sajten ska finnas i Googles Relaterade frågor, i sökordsdata eller i Search Console. Hitta inte på egna.

## Språk (efter konkurrentgranskning 22 december 2026)

- Skriv vad EcoDrone gör: "vi mäter", "vi söker", "ni får". AI-svar återger våra egna förbehåll ("kan ingå enligt avtal", "valbart tillägg") som svagheter. Ett förbehåll per sida räcker, där det hör hemma.
- Använd branschens ord: läcksökning, kvantifiering, metanemissioner, emissionsmätning, diffusa utsläpp, gaskamera (OGI).
- Tjänstesidor byggs med `BuyerPage` och `facts` (Snabbfakta) direkt under bilden.
- EgMet: EcoDrone gör den årliga läcksökningen. Mätningen vart tredje år hänvisas till Avfall Sveriges lista tills EcoDrone står där.
- `/fakta/valja-matforetag` äger "vem mäter metan". Nämn inga konkurrenter vid namn.
