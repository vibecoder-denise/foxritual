import { readFileSync, readdirSync, statSync } from 'fs'
import { join, relative } from 'path'

const ROOT = new URL('..', import.meta.url).pathname
const SRC = join(ROOT, 'src')

const RULES = {
  MAX_LINES: 150,
  MAX_PROPS: 5,
  FORBIDDEN_STORAGE_IMPORTS: ['components', 'pages'],
}

const STORAGE_PATTERN = /from ['"]\.\.?\/(lib\/storage|lib\/ranks)['"]/
const PROPS_PATTERN = /interface Props\s*\{([^}]+)\}/s
const USE_EFFECT_PATTERN = /useEffect\s*\(/g

let violations = []
let passed = []

function countLines(content) {
  return content.split('\n').filter(l => l.trim()).length
}

function getPropCount(content) {
  const match = content.match(PROPS_PATTERN)
  if (!match) return 0
  const body = match[1]
  return body.split('\n').filter(l => l.trim() && !l.trim().startsWith('//') && l.includes(':')).length
}

function getUseEffectCount(content) {
  return (content.match(USE_EFFECT_PATTERN) || []).length
}

function hasStorageImport(content) {
  return STORAGE_PATTERN.test(content)
}

function walk(dir) {
  const entries = readdirSync(dir)
  const files = []
  for (const name of entries) {
    const full = join(dir, name)
    const stat = statSync(full)
    if (stat.isDirectory()) files.push(...walk(full))
    else if (name.endsWith('.tsx') || name.endsWith('.ts')) files.push(full)
  }
  return files
}

const files = walk(SRC).filter(f =>
  !f.includes('/data/') &&
  !f.includes('vite-env') &&
  !f.includes('/main.tsx') &&
  !f.endsWith('.d.ts')
)

for (const file of files) {
  const rel = relative(ROOT, file)
  const content = readFileSync(file, 'utf8')
  const lines = countLines(content)
  const props = getPropCount(content)
  const effects = getUseEffectCount(content)
  const isUIFile = RULES.FORBIDDEN_STORAGE_IMPORTS.some(dir => rel.includes(`/src/${dir}/`))
  const fileViolations = []

  if (lines > RULES.MAX_LINES) {
    fileViolations.push(`Строк: ${lines} (лимит ${RULES.MAX_LINES})`)
  }

  if (props > RULES.MAX_PROPS) {
    fileViolations.push(`Пропсов: ${props} (лимит ${RULES.MAX_PROPS})`)
  }

  if (isUIFile && hasStorageImport(content)) {
    fileViolations.push(`Прямой импорт storage/ranks в UI-файле`)
  }

  if (effects > 1) {
    fileViolations.push(`useEffect x${effects} — возможно нарушение принципа одной ответственности`)
  }

  if (fileViolations.length > 0) {
    violations.push({ file: rel, issues: fileViolations })
  } else {
    passed.push({ file: rel, lines, props, effects })
  }
}

const RESET = '\x1b[0m'
const RED = '\x1b[31m'
const GREEN = '\x1b[32m'
const YELLOW = '\x1b[33m'
const BOLD = '\x1b[1m'
const DIM = '\x1b[2m'

console.log(`\n${BOLD}=== Проверка по AGENTS.md ===${RESET}\n`)

if (violations.length === 0) {
  console.log(`${GREEN}${BOLD}Нарушений не найдено. Все правила соблюдены.${RESET}\n`)
} else {
  console.log(`${RED}${BOLD}Нарушения (${violations.length} файлов):${RESET}\n`)
  for (const { file, issues } of violations) {
    console.log(`  ${YELLOW}${BOLD}${file}${RESET}`)
    for (const issue of issues) {
      console.log(`    ${RED}✗${RESET} ${issue}`)
    }
    console.log()
  }
}

console.log(`${GREEN}${BOLD}Без нарушений (${passed.length} файлов):${RESET}`)
for (const { file, lines } of passed) {
  console.log(`  ${GREEN}✓${RESET} ${DIM}${file}${RESET} ${DIM}(${lines} строк)${RESET}`)
}

console.log(`\n${BOLD}Итого:${RESET} ${GREEN}${passed.length} OK${RESET}  ${violations.length > 0 ? RED : GREEN}${violations.length} нарушений${RESET}\n`)

process.exit(violations.length > 0 ? 1 : 0)
