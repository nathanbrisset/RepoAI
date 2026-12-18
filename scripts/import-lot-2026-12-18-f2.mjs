#!/usr/bin/env node
/**
 * Catalogue lot 2026-12-18-f1 — 70 tools, 70 publishable (0 hold).
 *
 *   node scripts/import-lot-2026-12-18-f2.mjs [--dry-run]
 */
import crypto from "crypto"
import fs from "fs"
import path from "path"
import { spawnSync } from "child_process"
import { fileURLToPath } from "url"
import { scanVisitorCopy } from "./check-visitor-copy.mjs"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const importDir = path.join(root, "data/import-lot-2026-12-18-f2")

/** @typedef {{ name: string, dir: string, csv: string, copy: string, featuresEn: string, featuresFr: string, md5: string, lotSize: number }} LotPack */

/** @type {LotPack[]} */
const LOT_PACKS = [
  {
    name: "lot-2026-12-18-f2",
    dir: importDir,
    csv: "lot-70.csv",
    copy: "copy-70.json",
    featuresEn: "features-en-70.json",
    featuresFr: "features-fr-70.json",
    md5: "md5.json",
    lotSize: 70,
  },
]
const toolsDir = path.join(root, "content/tools")
const toolIdsPath = path.join(root, "content/tool-ids.json")
const frPath = path.join(root, "content/i18n/fr-tools.json")
const publicLogos = path.join(root, "public/logos")
const publicShots = path.join(root, "public/screenshots")
const VERIFIED = "2026-12-18"
const TOTAL_LOT_SIZE = LOT_PACKS.reduce((n, p) => n + p.lotSize, 0)
const dryRun = process.argv.includes("--dry-run")

const FORBIDDEN_IDS = new Set([])

/** CSV research tags that must not appear on visitor-facing fiches or related-tool cards. */
const INTERNAL_IMPORT_TAGS = new Set(["new-not-in-catalogue", "established", "new-30d"])

function isInternalImportTag(tag) {
  const t = String(tag).trim().toLowerCase()
  return INTERNAL_IMPORT_TAGS.has(t) || t.startsWith("promo-")
}

function publicTagsFromCsv(raw, toolName) {
  const tags = (raw || "")
    .split(",")
    .map((t) => t.trim().toLowerCase().replace(/\s+/g, "-"))
    .filter(Boolean)
    .filter((t) => !isInternalImportTag(t))
  if (!tags.length) throw new Error(`No public tags left for ${toolName} after stripping internal CSV tags`)
  return tags
}

/** Strip import/process wording about unlisted or unconfirmed prices from visitor copy. */
const VISITOR_COPY_TRIMS = [
  [
    /\. No amounts are given because the monthly figures are not fully confirmed\.?/gi,
    ". List prices are on the official pricing page.",
  ],
  [
    /\. No amounts are given because the monthly and yearly figures are not fully confirmed\.?/gi,
    ". List prices are on the official pricing page.",
  ],
  [
    /\. No amounts are given because the monthly and annual figures are not fully confirmed\.?/gi,
    ". List prices are on the official pricing page.",
  ],
  [
    /\. No amounts are given for Pro and Team because the page shows figures that do not match each other\.?/gi,
    ". Pro and Team list prices are on the official pricing page.",
  ],
  [
    /; no price is published for it, so none is given here\.?/gi,
    "; see the official site for its pricing.",
  ],
  [/\. No amount is given here\.?$/i, ""],
  [/\. Aucun montant n’est indiqué ici\.?$/i, ""],
  [
    /\. Aucun montant n’est indiqué car les tarifs mensuels ne sont pas entièrement confirmés\.?/i,
    ". Les tarifs de liste sont sur la page des tarifs officielle.",
  ],
  [
    /\. Aucun montant n’est indiqué car les tarifs mensuels et annuels ne sont pas entièrement confirmés\.?/i,
    ". Les tarifs de liste sont sur la page des tarifs officielle.",
  ],
  [
    /; aucun prix n’est publié pour lui, donc aucun n’est indiqué ici\.?/i,
    "; consulte le site officiel pour ses tarifs.",
  ],
]

function sanitizeVisitorCopy(text) {
  let out = String(text ?? "").trim()
  if (!out) return out
  for (const [pattern, replacement] of VISITOR_COPY_TRIMS) {
    out = out.replace(pattern, replacement)
  }
  return out.trim()
}

/** CSV category labels → public taxonomy ids (never legacy text / data-processing). */
const CATEGORY_SLUG = {
  "LLM & Chatbots": "llm-chatbots",
  "AI Agents": "ai-agents",
  "Automation & Workflows": "automation",
  Coding: "coding",
  "Coding & Dev Tools": "coding",
  Design: "design",
  "Design & UI": "design",
  "Image Generation": "image",
  "Image Generation & Editing": "image",
  Marketing: "marketing",
  "Marketing & SEO": "marketing",
  "No-code & App Builders": "no-code",
  Productivity: "productivity",
  "Productivity & Workspace": "productivity",
  "Video Creation": "video",
  Video: "video",
  "Voice & Speech": "voice",
  Audio: "voice",
  Text: "writing",
  "Writing & Content": "writing",
  "Data Processing": "data",
  "Data & Analytics": "data",
  "Education & Learning": "education",
  "Music & Audio": "music",
  "Meetings & Notes": "meetings",
  "Search & Research": "search",
  "Sales & CRM": "sales",
  "Finance & Accounting": "finance",
  Legal: "legal",
  "Customer Support": "support",
  "HR & Recruiting": "hr",
  "Health & Medical": "health",
  Security: "security",
  "AI Detection": "ai-detection",
}

const PUBLIC_CATEGORY_IDS = new Set(
  JSON.parse(fs.readFileSync(path.join(root, "content/taxonomy.json"), "utf8")).categories.map((c) => c.id),
)

const COUNTRY_ISO = {
  india: "IN",
  "united states": "US",
  usa: "US",
  france: "FR",
  switzerland: "CH",
  germany: "DE",
  uk: "GB",
  "united kingdom": "GB",
  spain: "ES",
  canada: "CA",
  australia: "AU",
  singapore: "SG",
  israel: "IL",
  netherlands: "NL",
  sweden: "SE",
  norway: "NO",
  finland: "FI",
  italy: "IT",
  japan: "JP",
  china: "CN",
  brazil: "BR",
  montenegro: "ME",
  indonesia: "ID",
  ireland: "IE",
  estonia: "EE",
  ukraine: "UA",
  mexico: "MX",
  georgia: "GE",
  "south korea": "KR",
  korea: "KR",
  poland: "PL",
  turkey: "TR",
  portugal: "PT",
  belgium: "BE",
  austria: "AT",
  denmark: "DK",
  "new zealand": "NZ",
  argentina: "AR",
  colombia: "CO",
  chile: "CL",
  peru: "PE",
  vietnam: "VN",
  thailand: "TH",
  philippines: "PH",
  malaysia: "MY",
  taiwan: "TW",
  "hong kong": "HK",
  uae: "AE",
  "united arab emirates": "AE",
  egypt: "EG",
  nigeria: "NG",
  kenya: "KE",
  "south africa": "ZA",
  romania: "RO",
  hungary: "HU",
  czechia: "CZ",
  "czech republic": "CZ",
  slovakia: "SK",
  croatia: "HR",
  serbia: "RS",
  bulgaria: "BG",
  greece: "GR",
  norway: "NO",
  finland: "FI",
  luxembourg: "LU",
  latvia: "LV",
  lithuania: "LT",
  slovenia: "SI",
  cyprus: "CY",
  malta: "MT",
  iceland: "IS",
  pakistan: "PK",
  bangladesh: "BD",
  nepal: "NP",
  sri_lanka: "LK",
  "sri lanka": "LK",
}

/** When deliver slug would overwrite an existing catalogue entry */
const COLLISION_RENAMES = {}

const CURRENCY_LEAK = /\$|(?:^|\s)USD\b|\bdollars?\b|£|(?:^|\s)GBP\b/i

function writeJson(file, value) {
  if (dryRun) return
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`)
}

function md5File(file) {
  return crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex")
}

function parseCsv(text) {
  const normalized = text.replace(/^\uFEFF/, "")
  const rows = []
  let row = []
  let cell = ""
  let quoted = false
  for (let i = 0; i < normalized.length; i++) {
    const c = normalized[i]
    if (quoted) {
      if (c === '"') {
        if (normalized[i + 1] === '"') {
          cell += '"'
          i++
        } else quoted = false
      } else cell += c
    } else if (c === '"') quoted = true
    else if (c === ",") {
      row.push(cell)
      cell = ""
    } else if (c === "\n") {
      row.push(cell)
      rows.push(row)
      row = []
      cell = ""
    } else if (c !== "\r") cell += c
  }
  if (cell.length || row.length) {
    row.push(cell)
    rows.push(row)
  }
  const headers = rows[0].map((h) => h.trim())
  return rows
    .slice(1)
    .filter((r) => r.some((v) => v && v.trim()))
    .map((r) => Object.fromEntries(headers.map((h, i) => [h, (r[i] ?? "").trim()])))
}

function urlsFrom(text) {
  const found = text.match(/https?:\/\/[^\s;,)"']+/g) || []
  const unique = []
  for (const raw of found) {
    const url = raw.replace(/[.)\]]+$/, "")
    try {
      const parsed = new URL(url)
      if (!unique.includes(parsed.href)) unique.push(parsed.href)
    } catch {
      /* skip */
    }
  }
  return unique
}

function pricingFor(row, pricingEn) {
  const label = (row.pricing || "").trim()
  if (!label) return { verified: false, uncertain: true }
  const verified = /^\d{4}-\d{2}-\d{2}$/.test((row.pricing_verified_on || "").trim())
  const base = {
    verified,
    ...(pricingEn ? { details: pricingEn } : {}),
  }

  if (/^free$/i.test(label)) return { ...base, model: "free", label: "Free" }
  if (/freemium/i.test(label)) return { ...base, model: "freemium", label: "Freemium" }
  if (/premium/i.test(label)) return { ...base, model: "paid", label: "Premium" }
  if (/enterprise/i.test(label)) return { ...base, model: "enterprise", label: "Enterprise" }
  if (/usage/i.test(label)) return { ...base, model: "usage-based", label: "Usage-based" }
  return { verified: false, uncertain: true, note: label }
}

/** ISO 3166-1 alpha-2 whitelist (rejects UK, EU, etc.). */
const ISO3166_ALPHA2 = new Set(
  "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(
    " ",
  ),
)

function parseHqCountry(raw) {
  const trimmed = (raw || "").trim()
  if (!trimmed) return {}
  if (/^[A-Za-z]{2}$/.test(trimmed)) {
    const upper = trimmed.toUpperCase()
    if (!ISO3166_ALPHA2.has(upper)) return {}
    return { hqCountry: upper, hqCountrySource: "import" }
  }
  const iso = COUNTRY_ISO[trimmed.toLowerCase()]
  if (!iso || !ISO3166_ALPHA2.has(iso)) return {}
  return { hqCountry: iso, hqCountrySource: "import" }
}

const HOWTO_TITLE_MAX = 90

const PROTECTED_ABBREVS = new Set(["excl.", "etc.", "e.g.", "i.e.", "vs.", "fig.", "approx."])

function tokenEndingAt(text, endIndex) {
  let start = endIndex
  while (start > 0 && /[\w.]/.test(text[start - 1])) start--
  return text.slice(start, endIndex + 1).toLowerCase()
}

/** Same rules as lib/i18n/truncate-how-to-title.mjs (PR #51). */
function firstSentenceForHowTo(text) {
  const trimmed = String(text).trim()
  for (let i = 0; i < trimmed.length; i++) {
    const c = trimmed[i]
    if (c !== "." && c !== "!" && c !== "?") continue
    const token = tokenEndingAt(trimmed, i)
    if (PROTECTED_ABBREVS.has(token)) continue
    const next = trimmed[i + 1]
    if (i === trimmed.length - 1 || (next && /\s/.test(next))) {
      return trimmed.slice(0, i + 1).trim()
    }
  }
  return trimmed
}

function openParensBefore(text, index) {
  let count = 0
  for (let i = 0; i < index; i++) {
    if (text[i] === "(") count++
  }
  return count
}

function closeParensBefore(text, index) {
  let count = 0
  for (let i = 0; i < index; i++) {
    if (text[i] === ")") count++
  }
  return count
}

function endsInsideUnclosedParen(text) {
  let depth = 0
  for (const ch of text) {
    if (ch === "(") depth++
    else if (ch === ")") depth = Math.max(0, depth - 1)
  }
  return depth > 0
}

function cutOnWordBoundary(slice, max) {
  const lastSpace = slice.lastIndexOf(" ")
  if (lastSpace <= Math.floor(max * 0.45)) return slice.trim()
  const candidate = slice.slice(0, lastSpace).trim()
  const tail = slice.slice(lastSpace + 1).trim().toLowerCase()
  if (PROTECTED_ABBREVS.has(tail) || PROTECTED_ABBREVS.has(`${tail}...`)) {
    return candidate
  }
  return candidate
}

function truncateHowToTitle(text, max = HOWTO_TITLE_MAX) {
  const trimmed = String(text).trim()
  if (trimmed.length <= max) return trimmed

  let sliceEnd = max
  const slice = trimmed.slice(0, sliceEnd)
  const open = openParensBefore(trimmed, sliceEnd)
  const close = closeParensBefore(trimmed, sliceEnd)

  if (open > close) {
    const lastOpen = slice.lastIndexOf("(")
    if (lastOpen > 0) {
      sliceEnd = lastOpen
    } else {
      const closing = trimmed.indexOf(")", sliceEnd)
      if (closing !== -1 && closing < max + 40) {
        return `${trimmed.slice(0, closing + 1).trim()}...`
      }
    }
  }

  let bounded = cutOnWordBoundary(trimmed.slice(0, sliceEnd), max)
  bounded = bounded.replace(/[,;:!–\-]+$/u, "").trim()
  let result = bounded.endsWith("...") ? bounded : `${bounded}...`
  if (endsInsideUnclosedParen(result.replace(/\.\.\.$/, ""))) {
    const lastOpen = result.lastIndexOf("(")
    if (lastOpen > 0) {
      result = `${result.slice(0, lastOpen).trim()}...`
    }
  }
  return result
}

function howToStepTitle(description) {
  const trimmed = String(description).trim()
  if (!trimmed) return "Step"
  let title = firstSentenceForHowTo(trimmed)
  title = truncateHowToTitle(title)
  return title.length >= 3 ? title : trimmed.slice(0, HOWTO_TITLE_MAX)
}

function howToTitleCheck(tool) {
  const issues = []
  for (const key of ["howToUse", "howToUse_fr"]) {
    if (!Array.isArray(tool[key])) continue
    for (const step of tool[key]) {
      const title = String(step.title || "").trim()
      const desc = String(step.description || "").trim()
      if (!title || title === desc) continue
      const first = firstSentenceForHowTo(desc)
      if (
        title.length < desc.length &&
        !title.endsWith("...") &&
        title !== first &&
        desc.startsWith(title)
      ) {
        issues.push({ field: key, problem: "mid-word truncate without ellipsis", title })
      }
      if (endsInsideUnclosedParen(title.replace(/\.\.\.$/, ""))) {
        issues.push({ field: key, problem: "unclosed parenthesis", title })
      }
      const sansEllipsis = title.replace(/\.\.\.$/, "")
      if (sansEllipsis.length < desc.length && sansEllipsis.endsWith(".")) {
        const tail = tokenEndingAt(sansEllipsis, sansEllipsis.length - 1)
        if (PROTECTED_ABBREVS.has(tail)) {
          issues.push({ field: key, problem: "cut on protected abbreviation", title })
        }
      }
    }
  }
  return issues
}

function howToStepsFromStrings(steps, name, url, titleOverrides) {
  if (!steps?.length) return undefined
  const overrides = Array.isArray(titleOverrides) ? titleOverrides : []
  const out = steps.map((text, index) => {
    const trimmed = String(text).trim()
    const override = String(overrides[index] ?? "").trim()
    let title = override || howToStepTitle(trimmed)
    if (title.includes("…") || title.includes("...")) {
      throw new Error(`How-to title must not end with ellipsis for ${name} step ${index + 1}`)
    }
    if (title.length > HOWTO_TITLE_MAX) {
      throw new Error(`How-to title exceeds ${HOWTO_TITLE_MAX} chars for ${name} step ${index + 1}`)
    }
    const step = { title, description: trimmed }
    if (index === 0 && url) {
      step.links = [{ label: name, url }]
    }
    return step
  })
  return out
}

function resolveToolId(deliverSlug, existingIds, thisLotDeliverSlugs) {
  if (FORBIDDEN_IDS.has(deliverSlug)) {
    throw new Error(`Forbidden tool slug in lot: ${deliverSlug}`)
  }
  let id = deliverSlug
  if (existingIds.has(id)) {
    if (thisLotDeliverSlugs.has(deliverSlug)) return id
    const alt = COLLISION_RENAMES[deliverSlug]
    if (!alt || existingIds.has(alt)) {
      throw new Error(`ID collision for deliver slug "${deliverSlug}" (existing id "${id}")`)
    }
    id = alt
  }
  return id
}

function resolveCategoryId(csvLabel) {
  const categoryId = CATEGORY_SLUG[csvLabel]
  if (!categoryId) throw new Error(`Unknown category "${csvLabel}"`)
  if (!PUBLIC_CATEGORY_IDS.has(categoryId)) {
    throw new Error(`Non-public category "${categoryId}" from "${csvLabel}"`)
  }
  return categoryId
}

function assertNoCurrencyLeakInDisplayedFields(tool, copyEntry, pricingFr) {
  const fields = [
    tool.summary,
    tool.description,
    tool.summary_fr,
    tool.description_fr,
    tool.pricing?.details,
    pricingFr,
    ...(tool.features || []),
    ...(tool.features_fr || []),
    ...(tool.howToUse || []).flatMap((s) => [s.title, s.description]),
    ...(tool.howToUse_fr || []).flatMap((s) => [s.title, s.description]),
  ]
  for (const f of fields) {
    if (typeof f === "string" && CURRENCY_LEAK.test(f)) {
      throw new Error(`Currency leak ($/USD/£/GBP) in displayed field for ${tool.id}`)
    }
  }
  if (copyEntry?.pricing_usd_official && Object.keys(tool).includes("pricing_usd_official")) {
    throw new Error(`pricing_usd_official must not be stored for ${tool.id}`)
  }
  if (copyEntry?.pricing_official_gbp && Object.keys(tool).includes("pricing_official_gbp")) {
    throw new Error(`pricing_official_gbp must not be stored for ${tool.id}`)
  }
}

function copyAssets(pairs, expectedMd5, deliverLogos, deliverShots) {
  const mismatches = []
  for (const { deliverSlug, id } of pairs) {
    const logoSrc = path.join(deliverLogos, `${deliverSlug}.png`)
    const shotSrc = path.join(deliverShots, `${deliverSlug}.webp`)
    const logoDst = path.join(publicLogos, `${id}.png`)
    const shotDst = path.join(publicShots, `${id}.webp`)
    for (const [kind, src, dst, map] of [
      ["logo", logoSrc, logoDst, expectedMd5.logos],
      ["screenshot", shotSrc, shotDst, expectedMd5.screenshots],
    ]) {
      if (!fs.existsSync(src)) throw new Error(`Missing deliver ${kind}: ${deliverSlug}`)
      const hash = md5File(src)
      const want = map?.[deliverSlug]
      if (want && hash !== want) {
        mismatches.push({ slug: deliverSlug, kind, want, got: hash })
      }
      if (!dryRun) fs.copyFileSync(src, dst)
    }
  }
  if (mismatches.length) {
    throw new Error(`MD5 mismatches: ${JSON.stringify(mismatches, null, 2)}`)
  }
}

function syncToolIds() {
  const ids = fs
    .readdirSync(toolsDir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""))
    .sort()
  writeJson(toolIdsPath, ids)
  return ids.length
}

function runCatalogIndex() {
  if (dryRun) return
  const script = path.join(root, "scripts/catalog-index.mjs")
  const result = spawnSync(process.execPath, [script], { cwd: root, stdio: "inherit" })
  if (result.status !== 0) {
    throw new Error("catalog-index.mjs failed — run npm run catalog:check")
  }
}

function findHomonyms(createdIds, rowsBySlug) {
  const homonyms = []
  const existingTools = fs
    .readdirSync(toolsDir)
    .filter((n) => n.endsWith(".json"))
    .map((n) => {
      const t = JSON.parse(fs.readFileSync(path.join(toolsDir, n), "utf8"))
      return { id: t.id, name: (t.name || "").trim().toLowerCase() }
    })
  const newNames = new Map()
  for (const id of createdIds) {
    const row = rowsBySlug.get(id)
    if (row) newNames.set((row.name || "").trim().toLowerCase(), id)
  }
  for (const [name, newId] of newNames) {
    if (!name) continue
    for (const ex of existingTools) {
      if (ex.id === newId) continue
      if (ex.name === name) {
        homonyms.push({ name: rowName(name), newId, existingId: ex.id })
      }
    }
  }
  return homonyms

  function rowName(n) {
    for (const row of rowsBySlug.values()) {
      if ((row.name || "").trim().toLowerCase() === n) return row.name
    }
    return n
  }
}

/**
 * @param {LotPack} pack
 * @param {{ existingIds: Set<string>, fr: Record<string, unknown>, createdIds: string[], renames: object[], categoryMappings: object, howToTitleIssues: object, packReports: object[] }} state
 */
function importPack(pack, state) {
  const packDir = pack.dir
  const copyPath = path.join(packDir, pack.copy)
  const csvPath = path.join(packDir, pack.csv)
  const featuresEnPath = path.join(packDir, pack.featuresEn)
  const featuresFrPath = path.join(packDir, pack.featuresFr)
  const md5Path = path.join(packDir, pack.md5)
  const deliverLogos = path.join(packDir, "deliver/logos")
  const deliverShots = path.join(packDir, "deliver/screenshots")

  const copyAll = JSON.parse(fs.readFileSync(copyPath, "utf8"))
  const held = copyAll.filter((e) => e.publishable === false)
  if (held.length) {
    throw new Error(`[${pack.name}] Unexpected hold entries: ${held.map((e) => e.slug).join(", ")}`)
  }
  const copyEntries = copyAll.filter((e) => e.publishable !== false)
  const SLUGS = copyEntries.map((e) => e.slug)
  if (SLUGS.length !== pack.lotSize) {
    throw new Error(`[${pack.name}] Expected ${pack.lotSize} publishable copy entries, got ${SLUGS.length}`)
  }
  if (SLUGS.some((slug) => FORBIDDEN_IDS.has(slug))) {
    throw new Error(`[${pack.name}] Forbidden slug in publishable set`)
  }

  const rows = parseCsv(fs.readFileSync(csvPath, "utf8"))
  if (rows.length !== SLUGS.length) {
    throw new Error(`[${pack.name}] Expected ${SLUGS.length} CSV rows, got ${rows.length}`)
  }

  const copyBySlug = Object.fromEntries(copyEntries.map((entry) => [entry.slug, entry]))
  const featuresEnBySlug = JSON.parse(fs.readFileSync(featuresEnPath, "utf8"))
  const featuresFrBySlug = JSON.parse(fs.readFileSync(featuresFrPath, "utf8"))
  for (const slug of SLUGS) {
    const en = featuresEnBySlug[slug]
    const frFeat = featuresFrBySlug[slug]
    if (!en?.length) throw new Error(`[${pack.name}] ${pack.featuresEn} missing or empty for ${slug}`)
    if (!frFeat?.length) throw new Error(`[${pack.name}] ${pack.featuresFr} missing or empty for ${slug}`)
    if (en.length !== frFeat.length) {
      throw new Error(`[${pack.name}] features count mismatch for ${slug}: EN ${en.length} vs FR ${frFeat.length}`)
    }
  }
  const featureSlugKeys = new Set([...Object.keys(featuresEnBySlug), ...Object.keys(featuresFrBySlug)])
  if (featureSlugKeys.size !== SLUGS.length) {
    throw new Error(`[${pack.name}] Expected ${SLUGS.length} feature slugs, got ${featureSlugKeys.size}`)
  }
  const expectedMd5 = JSON.parse(fs.readFileSync(md5Path, "utf8"))
  const thisLotDeliverSlugs = new Set(SLUGS)

  const idPairs = []
  const packCreatedIds = []
  const packRenames = []
  const packHowToTitleIssues = {}

  for (let i = 0; i < SLUGS.length; i++) {
    const deliverSlug = SLUGS[i]
    const id = resolveToolId(deliverSlug, state.existingIds, thisLotDeliverSlugs)
    if (id !== deliverSlug) {
      packRenames.push({ deliverSlug, id, reason: "existing tool id collision" })
    }
    idPairs.push({ deliverSlug, id })
    packCreatedIds.push(id)
    state.existingIds.add(id)
  }

  copyAssets(idPairs, expectedMd5, deliverLogos, deliverShots)

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]
    const deliverSlug = SLUGS[i]
    const { id } = idPairs[i]
    const copy = copyBySlug[deliverSlug]
    if (!copy) throw new Error(`Missing copy for ${deliverSlug}`)

    const name = row.name
    const url = (copy.official_url_final || row.official_url_final || copy.official_url || row.official_url).trim()
    new URL(url)
    const csvCategory = (copy.category || row.category || "").trim()
    const categoryId = resolveCategoryId(csvCategory)
    state.categoryMappings[csvCategory] = categoryId

    const pricingRow = { ...row, pricing: (copy.pricing_label || row.pricing || "").trim() }

    const tagSource = Array.isArray(copy.tags) && copy.tags.length ? copy.tags.join(",") : row.tags || ""
    const tags = publicTagsFromCsv(tagSource, name)

    const summary = row.short_description.trim()
    let description = row.long_description.trim()
    if (!description) description = summary
    if (!summary) throw new Error(`Empty copy for ${name}`)

    const shortFr = (copy.short_fr || row.short_description_fr || "").trim()

    const pricingEn = sanitizeVisitorCopy((copy.pricing_en || "").trim())
    const pricingFr = sanitizeVisitorCopy((copy.pricing_fr || "").trim())
    if (pricingEn && CURRENCY_LEAK.test(pricingEn)) {
      throw new Error(`pricing_en must be EUR-only for ${id}`)
    }
    if (pricingFr && CURRENCY_LEAK.test(pricingFr)) {
      throw new Error(`pricing_fr must be EUR-only for ${id}`)
    }

    const features = featuresEnBySlug[deliverSlug]
      .map((item) => sanitizeVisitorCopy(String(item).trim()))
      .filter(Boolean)
    const featuresFr = featuresFrBySlug[deliverSlug]
      .map((item) => sanitizeVisitorCopy(String(item).trim()))
      .filter(Boolean)
    if (featuresFr.some((line) => CURRENCY_LEAK.test(line))) {
      throw new Error(`features_fr must not include non-EUR currency for ${id}`)
    }
    const howToUse = howToStepsFromStrings(copy.howTo_en, name, url, copy.howToTitle_en)
    const howToUseFr = howToStepsFromStrings(copy.howTo_fr, name, url, copy.howToTitle_fr)

    const tool = {
      id,
      name,
      url,
      affiliateUrl: "",
      status: "active",
      summary,
      description,
      categories: [categoryId],
      tags,
      pricing: pricingFor(pricingRow, pricingEn || undefined),
      logo: `/logos/${id}.png`,
      image: `/screenshots/${id}.webp`,
      dateAdded: VERIFIED,
      lastVerified: VERIFIED,
      features,
      ...(howToUse?.length ? { howToUse } : {}),
      ...parseHqCountry(copy.hqCountry || row.hqCountry),
    }

    if (shortFr) {
      tool.summary_fr = shortFr
      tool.description_fr = shortFr
    }

    tool.features_fr = featuresFr

    if (howToUseFr?.length) {
      tool.howToUse_fr = howToUseFr
    }

    assertNoCurrencyLeakInDisplayedFields(tool, copy, pricingFr)

    const titleIssues = howToTitleCheck(tool)
    if (titleIssues.length) packHowToTitleIssues[id] = titleIssues

    writeJson(path.join(toolsDir, `${id}.json`), tool)

    if (!state.fr[id]) state.fr[id] = {}
    if (shortFr) {
      state.fr[id].summary_fr = shortFr
      state.fr[id].description_fr = shortFr
    }
    if (tool.features_fr?.length) state.fr[id].features_fr = tool.features_fr
    if (tool.howToUse_fr?.length) state.fr[id].howToUse_fr = tool.howToUse_fr
    if (pricingFr) state.fr[id].pricingNote_fr = pricingFr
  }

  const rowsBySlug = new Map(packCreatedIds.map((id, i) => [id, rows[i]]))
  const homonyms = dryRun ? [] : findHomonyms(packCreatedIds, rowsBySlug)

  state.createdIds.push(...packCreatedIds)
  state.renames.push(...packRenames)
  Object.assign(state.howToTitleIssues, packHowToTitleIssues)

  state.packReports.push({
    pack: pack.name,
    deliverSlugs: SLUGS,
    toolIds: packCreatedIds,
    idRenames: packRenames,
    homonyms,
    howToTitleIssues: packHowToTitleIssues,
  })
}

function main() {
  const existingIds = new Set(JSON.parse(fs.readFileSync(toolIdsPath, "utf8")))
  const fr = JSON.parse(fs.readFileSync(frPath, "utf8"))
  const state = {
    existingIds,
    fr,
    createdIds: [],
    renames: [],
    categoryMappings: {},
    howToTitleIssues: {},
    packReports: [],
  }

  for (const pack of LOT_PACKS) {
    importPack(pack, state)
  }

  if (state.createdIds.length !== TOTAL_LOT_SIZE) {
    throw new Error(`Expected ${TOTAL_LOT_SIZE} tools written, got ${state.createdIds.length}`)
  }

  const orderedFr = Object.fromEntries(Object.entries(state.fr).sort(([a], [b]) => a.localeCompare(b)))
  writeJson(frPath, orderedFr)

  const createdIds = state.createdIds
  const toolCount = dryRun ? "dry-run" : syncToolIds()
  let localLogosCheck = null
  if (!dryRun) {
    runCatalogIndex()
    const logoModule = fs.readFileSync(path.join(root, "lib/generated/local-logos.ts"), "utf8")
    const logoIds = new Set(
      (logoModule.match(/export const localLogoIds = (\[[\s\S]*?\])/)?.[1] || "[]")
        .match(/"([^"]+)"/g)
        ?.map((q) => q.slice(1, -1)) || [],
    )
    const missingFromLogos = createdIds.filter((id) => !logoIds.has(id))
    const indexModule = fs.readFileSync(path.join(root, "content/tools/index.ts"), "utf8")
    const missingFromIndex = createdIds.filter((id) => !indexModule.includes(`from "./${id}.json"`))
    localLogosCheck = {
      lotIds: createdIds.length,
      missingFromLocalLogos: missingFromLogos,
      missingFromCatalogIndex: missingFromIndex,
      pass: missingFromLogos.length === 0 && missingFromIndex.length === 0,
    }
    if (!localLogosCheck.pass) {
      throw new Error(`Catalog index missing lot ids: ${JSON.stringify(localLogosCheck)}`)
    }
  }

  let visitorCopyCheck = dryRun ? "dry-run" : null
  if (!dryRun) {
    const visitorHits = scanVisitorCopy()
    visitorCopyCheck = { pass: visitorHits.length === 0, count: visitorHits.length, hits: visitorHits }
    if (visitorHits.length) {
      throw new Error(`Visitor-copy check failed (${visitorHits.length}): ${JSON.stringify(visitorHits.slice(0, 5))}`)
    }
  }

  const report = {
    date: VERIFIED,
    packs: state.packReports,
    toolIds: createdIds,
    idRenames: state.renames,
    toolsWritten: createdIds.length,
    toolFiles: toolCount,
    md5Verified: true,
    catalogIndexRegenerated: !dryRun,
    forbiddenExcluded: [...FORBIDDEN_IDS],
    categoryMappings: state.categoryMappings,
    currencyLeakCheck: "pass",
    howToTitleIssues: state.howToTitleIssues,
    howToTitleCheck: Object.keys(state.howToTitleIssues).length === 0 ? "pass" : state.howToTitleIssues,
    localLogosCheck,
    visitorCopyCheck,
  }
  writeJson(path.join(importDir, "import-report.json"), report)
  console.log(JSON.stringify(report, null, 2))
}

main()