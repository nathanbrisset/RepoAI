#!/usr/bin/env node
/**
 * Fail when catalogue tools expose internal import/research signals in tags or visitor copy.
 */
import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const toolsDir = path.join(root, "content/tools")
const frPath = path.join(root, "content/i18n/fr-tools.json")

const TAG_EXACT = new Set(["new-not-in-catalogue", "established", "new-30d"])
const TAG_PREFIXES = ["promo-", "hold", "retake", "new-"]
/** Public catalogue tags grandfathered before import-signal guard (not lot workflow markers). */
const TAG_ALLOWLIST = new Set(["new-tab", "promo-videos"])

const VISITOR_COPY_PATTERNS = [
  { id: "not-fully-confirmed", pattern: /not fully confirmed/i },
  { id: "figures-do-not-match", pattern: /figures that do not match/i },
  { id: "fr-pas-entièrement-confirmés", pattern: /ne sont pas entièrement confirmés/i },
  { id: "fr-ne-concordent-pas", pattern: /ne concordent pas/i },
  { id: "fr-figures-qui-ne-concordent", pattern: /chiffres qui ne concordent/i },
  {
    id: "chercheur-internal",
    pattern: /\bChercheur\b/,
    allow: (text) => /forfait Chercheur/.test(text),
  },
]

function collectStrings(value, out) {
  if (typeof value === "string") out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out))
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => collectStrings(v, out))
}

function isBlockedTag(tag) {
  const t = String(tag).trim().toLowerCase()
  if (!t || TAG_ALLOWLIST.has(t)) return false
  if (TAG_EXACT.has(t)) return true
  for (const prefix of TAG_PREFIXES) {
    if (prefix === "new-" && t === "new-tab") continue
    if (t.startsWith(prefix)) return true
  }
  return false
}

const hits = []

for (const file of fs.readdirSync(toolsDir).filter((n) => n.endsWith(".json"))) {
  const tool = JSON.parse(fs.readFileSync(path.join(toolsDir, file), "utf8"))
  const id = tool.id || file.replace(/\.json$/, "")
  for (const tag of tool.tags || []) {
    if (isBlockedTag(tag)) hits.push({ id, kind: "tag", value: tag })
  }
  const strings = []
  collectStrings(tool, strings)
  for (const text of strings) {
    for (const rule of VISITOR_COPY_PATTERNS) {
      if (!rule.pattern.test(text)) continue
      if (rule.allow?.(text)) continue
      hits.push({ id, kind: `copy:${rule.id}`, snippet: text.slice(0, 120) })
    }
  }
}

const fr = JSON.parse(fs.readFileSync(frPath, "utf8"))
for (const [id, overlay] of Object.entries(fr)) {
  const strings = []
  collectStrings(overlay, strings)
  for (const text of strings) {
    for (const rule of VISITOR_COPY_PATTERNS) {
      if (!rule.pattern.test(text)) continue
      if (rule.allow?.(text)) continue
      hits.push({ id, kind: `fr:${rule.id}`, snippet: text.slice(0, 120) })
    }
  }
}

if (hits.length) {
  console.error(`internal-catalogue-signals check failed: ${hits.length} hit(s)`)
  for (const h of hits.slice(0, 40)) {
    console.error(`  ${h.id}\t${h.kind}\t${h.value || h.snippet}`)
  }
  if (hits.length > 40) console.error(`  … and ${hits.length - 40} more`)
  process.exit(1)
}

console.log("internal-catalogue-signals check passed (0 hits).")