#!/usr/bin/env bash
# Le Parisien Article API – cURL example
# Usage: PILOTERR_API_KEY=your-key ./article.sh
set -euo pipefail

curl -sS --fail-with-body -G "https://api.piloterr.com/v2/leparisien/article" \
  -H "x-api-key: ${PILOTERR_API_KEY}" \
  --data-urlencode query=https://www.leparisien.fr/economie/paracetamol-made-in-france-letat-devoile-la-date-de-la-relocalisation-effective-de-la-production-28-12-2026-4FK3IWEFR5EXJIO7RKY7L7ZHSA.php
