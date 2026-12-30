<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=leparisien-scraper"><img src="images/banner.png" alt="Le Parisien Scraper API by Piloterr – scrape Le Parisien data as JSON" width="100%"></a>
</p>

# Le Parisien Scraper API

[![Discord](https://img.shields.io/badge/Discord-Join%20the%20community-5865F2?logo=discord&logoColor=white)](https://discord.gg/CFj3ph8aHU) [![Get API key](https://img.shields.io/badge/Piloterr-Get%20a%20free%20API%20key-111827)](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=leparisien-scraper) [![API docs](https://img.shields.io/badge/Docs-OpenAPI-0EA5E9)](https://app.piloterr.com/openapi) [![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

The **Piloterr Le Parisien Scraper API** lets you extract public data from Le Parisien as **clean, structured JSON** — no proxies, headless browsers or HTML parsing to maintain. Endpoints available in production:

- **Le Parisien Article API** — Read a Le Parisien article from its URL: headline, byline, dates, section, image and paragraphs, for press monitoring or French text analysis.
- **Le Parisien Search API** — Get Le Parisien story links and headlines from the front page or a section URL, or filter front page headlines by keyword, to follow French news.

Use it for media monitoring, news aggregation, sentiment analysis, market intelligence or grounding LLM answers with fresh articles.

| Endpoint | Path | Credits | What you get |
|---|---|---|---|
| [Le Parisien Article API](#le-parisien-article-api) | `/v2/leparisien/article` | 100 | Read a Le Parisien article from its URL |
| [Le Parisien Search API](#le-parisien-search-api) | `/v2/leparisien/search` | 100 | Get Le Parisien story links and headlines from the front page or a section URL, or filter front page headlines by keyword, to follow French news. |

## Table of contents

- [How it works](#how-it-works)
- [Le Parisien Article API](#le-parisien-article-api)
- [Le Parisien Search API](#le-parisien-search-api)
- [Code examples in other languages](#code-examples-in-other-languages)
- [Practical use cases](#practical-use-cases)
- [Why Piloterr?](#why-piloterr)
- [FAQ](#faq)
- [Official SDKs](#official-sdks)
- [Related scrapers](#related-scrapers)
- [Support](#support)

## How it works

1. **Create a free Piloterr account** and copy your API key from the [dashboard](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=leparisien-scraper).
2. **Send a `GET` (or `POST`) request** to `https://api.piloterr.com/v2/...` with the header `x-api-key: YOUR_API_KEY`.
3. **Receive structured JSON** — Piloterr handles rendering, proxies, retries and parsing.

```bash
export PILOTERR_API_KEY="your-api-key"
pip install requests        # Python
# TypeScript: Node.js 18+ (native fetch), run with `npx tsx file.ts`
```

> Every endpoint accepts both `GET` (query string) and `POST` (JSON body with the same fields).

## Le Parisien Article API

Read a Le Parisien article from its URL: headline, byline, dates, section, image and paragraphs, for press monitoring or French text analysis.

`GET | POST https://api.piloterr.com/v2/leparisien/article` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | ✅ | URL of an article on leparisien.fr, such as a url returned by Le Parisien Search. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/leparisien/article",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.leparisien.fr/economie/paracetamol-made-in-france-letat-devoile-la-date-de-la-relocalisation-effective-de-la-production-28-12-2026-4FK3IWEFR5EXJIO7RKY7L7ZHSA.php",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type LeParisienArticle = {
  url?: string;
  title?: string;
  authors?: string[];
  section?: string;
  image_url?: string;
  paragraphs?: string[];
  updated_at?: string;
  description?: string;
  published_at?: string;
};

const params = new URLSearchParams({
  "query": "https://www.leparisien.fr/economie/paracetamol-made-in-france-letat-devoile-la-date-de-la-relocalisation-effective-de-la-production-28-12-2026-4FK3IWEFR5EXJIO7RKY7L7ZHSA.php",
});

const response = await fetch(`https://api.piloterr.com/v2/leparisien/article?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as LeParisienArticle;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/leparisien/article
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.leparisien.fr/economie/paracetamol-made-in-france-letat-devoile-la-date-de-la-relocalisation-effective-de-la-production-28-12-2026-4FK3IWEFR5EXJIO7RKY7L7ZHSA.php"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "url": "https://www.leparisien.fr/economie/paracetamol-made-in-france-letat-devoile-la-date-de-la-relocalisation-effective-de-la-production-28-12…",
  "title": "Paracétamol made in France : l’État dévoile la date de la relocalisation effective de la production",
  "authors": [
    "example"
  ],
  "section": "societe",
  "image_url": "https://www.leparisien.fr/resizer/Mt8TFfZmOOUm7xRr-tHpW3Ki8H4=/1600x900/filters:strip_icc()/cloudfront-eu-central-1.images.arcpublishing.…",
  "paragraphs": [
    "INFO LE PARISIEN. Le ministre de l’Industrie a signé un accord avec les entreprises qui vont produire ce principe actif en France à parti…",
    "Cette fois, c’est la bonne. Annoncée dès 2020, après des tensions en pharmacie sur les stocks de paracétamol pendant la pandémie de Covid…"
  ],
  "updated_at": "2026-12-28T08:15:00+01:00",
  "description": "INFO LE PARISIEN. Le ministre de l’Industrie a signé un accord avec les entreprises qui vont produire ce principe actif en France à parti…",
  "published_at": "2026-12-28T08:15:00+01:00"
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `url` | string | URL of the article that was read. |
| `title` | string | Headline of the article. |
| `authors` | string[] | Names credited on the article. |
| `section` | string | Section identifier of the article, such as societe. |
| `image_url` | string | URL of the main image. |
| `paragraphs` | string[] | Text of the page in reading order, one string per paragraph. |
| `updated_at` | string | Date and time of the last update, ISO 8601. |
| `description` | string | Standfirst published with the article. |
| `published_at` | string | Publication date and time, ISO 8601. |

## Le Parisien Search API

Get Le Parisien story links and headlines from the front page or a section URL, or filter front page headlines by keyword, to follow French news.

`GET | POST https://api.piloterr.com/v2/leparisien/search` · **100 credits per request** · [Full reference](https://app.piloterr.com/openapi)

### Request parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `query` | string | — | A keyword matched against front page headlines, or the URL of a page on leparisien.fr. Leave empty for the front page. |
| `page` | number | — | Page number, starting at 1, with 20 links per page. |

### Python example

```python
import json
import os
import requests

response = requests.get(
    "https://api.piloterr.com/v2/leparisien/search",
    headers={"x-api-key": os.environ["PILOTERR_API_KEY"]},
    params={
        "query": "https://www.leparisien.fr/economie/",
    },
    timeout=120,
)
response.raise_for_status()
data = response.json()

print(json.dumps(data, indent=2, ensure_ascii=False)[:2000])
```

### TypeScript example

```typescript
type LeParisienSearch = {
  results?: {
    url?: string;
    title?: string;
  }[];
  pagination?: {
    next?: unknown;
    page?: number;
    per_page?: number;
    total_pages?: number;
    total_results?: number;
  };
};

const params = new URLSearchParams({
  "query": "https://www.leparisien.fr/economie/",
});

const response = await fetch(`https://api.piloterr.com/v2/leparisien/search?${params}`, {
  headers: { "x-api-key": process.env.PILOTERR_API_KEY! },
});
if (!response.ok) throw new Error(`Piloterr error ${response.status}: ${await response.text()}`);

const data = (await response.json()) as LeParisienSearch;

console.log(JSON.stringify(data, null, 2).slice(0, 2000));
```

<details>
<summary><b>POST variant</b></summary>

```http
POST https://api.piloterr.com/v2/leparisien/search
x-api-key: YOUR_API_KEY
Content-Type: application/json

{"query": "https://www.leparisien.fr/economie/"}
```
</details>

### Output example

Example response from the API reference, abridged — real values depend on the page you scrape.

```json
{
  "results": [
    {
      "url": "https://www.leparisien.fr/pas-de-calais-62/elles-nont-rien-a-envier-a-celles-de-bretagne-les-premieres-huitres-de-la-cote-dopale-debarque…",
      "title": "« Elles n’ont rien à envier à celles de Bretagne ! » : les premières huîtres de la Côte d’Opale débarquent sur les tables de fêtes à 14h13"
    },
    {
      "url": "https://www.leparisien.fr/seine-et-marne-77/les-adoptions-ont-baisse-de-moitie-en-seine-et-marne-la-detresse-du-refuge-30-millions-damis-…",
      "title": "« Les adoptions ont baissé de moitié » : en Seine-et-Marne, la détresse du refuge 30 Millions d’Amis à 12h13"
    }
  ],
  "pagination": {
    "next": null,
    "page": 1,
    "per_page": 20,
    "total_pages": 2,
    "total_results": 40
  }
}
```

### Response fields

| Field | Type | Description |
|---|---|---|
| `results[]` | object[] | Story links, each with title, url and, when the link carries a picture, image_url. |
| `results[].url` | string |  |
| `results[].title` | string |  |
| `pagination` | object | page, per_page (links returned), total_results, total_pages and next (null). |
| `pagination.next` | null |  |
| `pagination.page` | integer |  |
| `pagination.per_page` | integer |  |
| `pagination.total_pages` | integer |  |
| `pagination.total_results` | integer |  |

## Code examples in other languages

Ready-to-run examples live in the [`examples/`](examples) folder. Each one reads your key from the `PILOTERR_API_KEY` environment variable.

| Language | Article | Search |
|---|---|---|
| cURL (Bash) | [`article`](examples/curl/article.sh) | [`search`](examples/curl/search.sh) |
| PHP | [`article`](examples/php/article.php) | [`search`](examples/php/search.php) |
| C# | [`article`](examples/csharp/Article.cs) | [`search`](examples/csharp/Search.cs) |
| Go | [`article`](examples/go/article.go) | [`search`](examples/go/search.go) |
| Java | [`article`](examples/java/ArticleExample.java) | [`search`](examples/java/SearchExample.java) |
| Ruby | [`article`](examples/ruby/article.rb) | [`search`](examples/ruby/search.rb) |
| Node.js | [`article`](examples/nodejs/article.mjs) | [`search`](examples/nodejs/search.mjs) |

## Practical use cases

- **Media monitoring** — Track mentions of your brand, competitors or topics as soon as stories are published.
- **News aggregation** — Build feeds and digests from front pages, sections and keyword searches.
- **NLP & sentiment analysis** — Run classification, entity extraction or sentiment models on clean article text.
- **Market intelligence** — Follow sector news for research, alerts and reports.
- **LLM grounding** — Feed AI agents and RAG pipelines with fresh, structured articles.

## Why Piloterr?

- **No infrastructure** — no proxies, headless browsers or CAPTCHA solving to run yourself.
- **Structured JSON** — stable, documented fields instead of brittle HTML selectors.
- **Pay per request** — transparent credit cost per endpoint, failed requests are retried for you.
- **One API key, hundreds of sources** — Le Parisien plus many other e-commerce, search and company data endpoints in the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=leparisien-scraper).
- **Any language** — plain HTTPS + JSON, with examples for Python, TypeScript, cURL, PHP, C#, Go, Java, Ruby and Node.js.
- **Run it over a list** — [Piloterr Dataflow](https://github.com/piloterr/dataflow) calls this API for every row of a CSV or a list, once or on a schedule, and returns the results as a file, an alert or a webhook.

## FAQ

### Is it legal to scrape Le Parisien?

Collecting publicly available data is generally allowed in many jurisdictions, but rules depend on your country, the data you collect and how you use it. Avoid personal data unless you have a lawful basis, respect the website's terms where they apply, and get legal advice for your specific use case. This is not legal advice. Article text is usually protected by copyright: monitoring headlines and links is common, but republishing full articles generally requires the publisher's permission.

### Do I need proxies or a headless browser?

No. Piloterr handles rendering, proxy rotation and retries on its side. You only send an HTTPS request with your `x-api-key` header and receive JSON.

### How much does a request cost?

Credits per call: `/v2/leparisien/article` **100**, `/v2/leparisien/search` **100**. See the [Piloterr website](https://www.piloterr.com?utm_source=github&utm_medium=referral&utm_campaign=leparisien-scraper) for plans.

### What data does the Le Parisien API return?

Each endpoint returns structured JSON: **Le Parisien Article** — `url`, `title`, `authors`, `section`, `image_url`, `paragraphs`; **Le Parisien Search** — `results[]`, `results[].url`, `results[].title`, `pagination`, `pagination.next`, `pagination.page`.

### How do I paginate Le Parisien results?

Use the `page` parameter and keep requesting while the response indicates more results.

### Which languages are supported?

Any language that can make an HTTP request. This README shows Python and TypeScript; the [`examples/`](examples) folder contains cURL, PHP, C#, Go, Java, Ruby and Node.js.

## Official SDKs

Use Piloterr from your own language with a typed client:

| SDK | Package | Install |
| --- | --- | --- |
| Node.js | [`@piloterr/sdk`](https://www.npmjs.com/package/@piloterr/sdk) | `npm install @piloterr/sdk` |
| Python | [`piloterr`](https://pypi.org/project/piloterr/) | `pip install piloterr` |
| Go | [`piloterr-go`](https://pkg.go.dev/github.com/piloterr/piloterr-go) | `go get github.com/piloterr/piloterr-go` |
| .NET | [`Piloterr`](https://www.nuget.org/packages/Piloterr) | `dotnet add package Piloterr` |
| Ruby | [`piloterr`](https://rubygems.org/gems/piloterr) | `gem install piloterr` |
| PHP | [`piloterr/sdk`](https://packagist.org/packages/piloterr/sdk) | `composer require piloterr/sdk` |
| Java | [`piloterr-java`](https://github.com/piloterr/piloterr-java) | build from source, see its README |
| CLI | [`@piloterr/cli`](https://www.npmjs.com/package/@piloterr/cli) | `npm install -g @piloterr/cli` |
| MCP server | [`@piloterr/mcp`](https://www.npmjs.com/package/@piloterr/mcp) | `npx -y @piloterr/mcp` |

## Related scrapers

- [20 Minutes Scraper API](https://github.com/piloterr/20minutes-scraper)
- [ABC News Australia Scraper API](https://github.com/piloterr/abcnetau-scraper)
- [Actu-Environnement Scraper API](https://github.com/piloterr/actuenvironnement-scraper)
- [Al Jazeera Scraper API](https://github.com/piloterr/aljazeera-scraper)
- [Al-Monitor Scraper API](https://github.com/piloterr/almonitor-scraper)
- [Ars Technica Scraper API](https://github.com/piloterr/arstechnica-scraper)
- [All Piloterr scrapers on GitHub](https://github.com/piloterr)

## Support

- 💬 Join the [Piloterr Discord](https://discord.gg/CFj3ph8aHU) to ask questions and share what you build.
- 📚 Browse the [API reference (OpenAPI)](https://app.piloterr.com/openapi) and the [Piloterr library](https://www.piloterr.com/library?utm_source=github&utm_medium=referral&utm_campaign=leparisien-scraper).
- 🔑 [Get your API key](https://app.piloterr.com/register?utm_source=github&utm_medium=referral&utm_campaign=leparisien-scraper).

---

<p align="center">
  <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=leparisien-scraper">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg">
      <img src="images/logo.svg" alt="Piloterr" height="32">
    </picture>
  </a>
  <br>
  <sub>Built by <a href="https://www.piloterr.com?utm_source=github&amp;utm_medium=referral&amp;utm_campaign=leparisien-scraper">Piloterr</a> — web scraping APIs for e-commerce, search, real estate and more, one API key.</sub>
</p>

<sub>Le Parisien is a trademark of its respective owner. This repository is not affiliated with or endorsed by Le Parisien. Examples are released under the MIT license.</sub>
