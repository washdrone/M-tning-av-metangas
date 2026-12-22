// Meddelar Bing och andra sökmotorer om ändrade sidor. Körs för hand efter publicering:
// node scripts/indexnow.mjs /branscher/deponier /tjanster/metanmatning-dronare
const host = 'www.ecodrone.se', key = '81049c07cebbe9f428f55b81a381de2f'
const urlList = process.argv.slice(2).map((p) => `https://${host}${p}`)
if (!urlList.length) { console.error('Ange minst en adress'); process.exit(1) }
const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }) })
console.log(r.status, urlList.length, 'adresser')
