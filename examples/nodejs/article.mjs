// Le Parisien Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://www.leparisien.fr/economie/paracetamol-made-in-france-letat-devoile-la-date-de-la-relocalisation-effective-de-la-production-28-12-2026-4FK3IWEFR5EXJIO7RKY7L7ZHSA.php",
});

const response = await fetch(`https://api.piloterr.com/v2/leparisien/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY },
  signal: AbortSignal.timeout(120_000),
});

if (!response.ok) {
  console.error(`Piloterr error ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
