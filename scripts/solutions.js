/* ============================================================
   DYNX Labs — Solution (service) pages: single source of truth
   File: scripts/solutions.js

   The six service pages (plus the index page HUB) live at a different slug per language:
     /es/soluciones/<slug-es>   ·   /en/solutions/<slug-en>
   Internal links use the language-neutral token "/solutions/<slug-en>",
   which scripts/rewrite-href.js (build) and assets/js/megamenu.js
   (runtime menu) turn into the right path for each language.

   Used by: scripts/build-i18n.js (pages), scripts/rewrite-href.js (links),
   generate-manifest.js (sitemap), scripts/og-images.js (share images) and
   scripts/seo/lib/site.js (audit model).

   Each page:
     key      locale namespace: solutions.<key>.* and services.<key>.description
     meta     meta.<meta>.title / .desc  (also og image: assets/images/og/<meta>.png)
     es / en  path after /<lang>/
     product  related product card (see PRODUCTS in build-i18n.js)
     faq      FAQ entries reused from faq.q<N> / faq.a<N> (only answers without figures)
   ============================================================ */

'use strict';

const SOLUTIONS = [
  { key: 'ai',           meta: 'solAiAgents',     es: 'soluciones/agentes-de-ia',             en: 'solutions/ai-agents',              product: 'synapse', faq: [6, 5, 4, 7] },
  { key: 'workflow',     meta: 'solWorkflow',     es: 'soluciones/automatizacion-de-procesos', en: 'solutions/workflow-automation',    product: 'connect', faq: [6, 4, 5, 7] },
  { key: 'dashboards',   meta: 'solDashboards',   es: 'soluciones/dashboards-y-reportes',     en: 'solutions/dashboards-reporting',   product: 'pulse',   faq: [6, 5, 4, 7] },
  { key: 'integrations', meta: 'solIntegrations', es: 'soluciones/integracion-de-sistemas',   en: 'solutions/system-integrations',    product: 'connect', faq: [6, 4, 7, 5] },
  { key: 'bi',           meta: 'solBi',           es: 'soluciones/inteligencia-de-negocios',  en: 'solutions/business-intelligence',  product: 'pulse',   faq: [4, 5, 7, 6] },
  { key: 'saas',         meta: 'solSaas',         es: 'soluciones/software-a-medida',         en: 'solutions/custom-saas',            product: 'orah',    faq: [2, 4, 7, 5] }
];

// Index page listing the six (same format as the Products overview page).
// Token "/solutions" -> /es/soluciones · /en/solutions.
const HUB = { key: 'hub', meta: 'solHub', es: 'soluciones', en: 'solutions' };

// Language-neutral link token -> per-language path (without the /<lang>/ prefix).
const TOKENS = {};
[HUB, ...SOLUTIONS].forEach(s => { TOKENS[`/${s.en}`] = { es: s.es, en: s.en }; });

module.exports = { SOLUTIONS, HUB, TOKENS };
