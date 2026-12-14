// Le Parisien Article API – Node.js example (Node 18+, native fetch, ES module)
// Usage: PILOTERR_API_KEY=your-key node article.mjs

const params = new URLSearchParams({
  "query": "https://www.leparisien.fr/elections/presidentielle/capitalisme-algorithmique-attaques-contre-melenchon-proportionnelle-ce-quil-faut-retenir-du-premier-grand-meeting-de-raphael-glucksmann-06-12-2026-HCNICXIUERESTI2SLLJWJ7FA4U.php",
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
