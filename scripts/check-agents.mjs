import { readFileSync, readdirSync, statSync } from 'fs'
import { join, relative, basename } from 'path'

const ROOT = new URL('..', import.meta.url).pathname
const SRC = join(ROOT, 'src')

const RULES = {
  MAX_COMPONENT_LINES: 150,
  MAX_FUNCTION_LINES: 20,
  MAX_PROPS: 5,
  FORBIDDEN_STORAGE_IMPORTS: ['components', 'pages'],
  NAMING: {
    components: { pattern: /^[A-Z][A-Za-z0-9]+\.tsx$/, label: 'PascalCase.tsx' },
    pages:      { pattern: /^[A-Z][A-Za-z0-9]+\.tsx$/, label: 'PascalCase.tsx' },
    hooks:      { pattern: /^use[A-Z][A-Za-z0-9]+\.ts$/, label: 'usePascalCase.ts' },
    lib:        { pattern: /^[a-z][A-Za-z0-9]+\.ts$/, label: 'camelCase.ts' },
  },
}

const STORAGE_PATTERN  = /from ['"]\.\.?\/(lib\/storage|lib\/ranks)['"]/
const PROPS_PATTERN    = /interface Props\s*\{([^}]+)\}/s
const USE_EFFECT_PATTERN = /useEffect\s*\(/g
const FN_START_PATTERN = /^\s*(export\s+)?(default\s+)?(async\s+)?function\s+\w+|^\s*(export\s+)?(const|let)\s+\w+\s*=\s*(async\s+)?(\([^)]*\)|[\w]+)\s*=>/
const JSX_PATTERN      = /<[A-Z][A-Za-z]*|<[a-z]+(?: |\/?>)|\breturn\s*\(/
const ANY_PATTERN      = /:\s*any\b|<any[,> ]|\bas\s+any\b/

function countLines(content) {
  return content.split('\n').filter(l => l.trim()).length
}

function getPropCount(content) {
  const match = content.match(PROPS_PATTERN)
  if (!match) return 0
  return match[1]
    .split('\n')
    .filter(l => l.trim() && !l.trim().startsWith('//') && l.includes(':'))
    .length
}

function getUseEffectCount(content) {
  return (content.match(USE_EFFECT_PATTERN) || []).length
}

function hasStorageImport(content) {
  return STORAGE_PATTERN.test(content)
}

function isJsxFunction(bodyLines) {
  return bodyLines.some(l => JSX_PATTERN.test(l))
}

function checkNaming(rel) {
  for (const [folder, rule] of Object.entries(RULES.NAMING)) {
    if (!rel.includes(`/src/${folder}/`)) continue
    const name = basename(rel)
    if (!rule.pattern.test(name)) {
      return `Имя файла \`${name}\` не соответствует формату ${rule.label} для папки ${folder}/`
    }
  }
  return null
}

function getAnyUsages(content) {
  const results = []
  content.split('\n').forEach((raw, i) => {
    const trimmed = raw.trim()
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return
    const stripped = trimmed.replace(/'[^']*'|"[^"]*"|`[^`]*`/g, '""')
    if (ANY_PATTERN.test(stripped)) results.push(i + 1)
  })
  return results
}

function getLongFunctions(content) {
  const lines = content.split('\n')
  const results = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (!FN_START_PATTERN.test(line)) { i++; continue }
    if (line.indexOf('{') === -1) { i++; continue }

    let depth = 0
    const start = i
    const bodyLines = []

    for (let j = i; j < lines.length; j++) {
      const l = lines[j]
      for (const ch of l) {
        if (ch === '{') depth++
        else if (ch === '}') depth--
      }
      if (l.trim()) bodyLines.push(l)
      if (depth === 0 && bodyLines.length > 1) {
        if (!isJsxFunction(bodyLines) && bodyLines.length > RULES.MAX_FUNCTION_LINES) {
          const name = line.match(/function\s+(\w+)/) || line.match(/(?:const|let)\s+(\w+)/)
          results.push({ line: start + 1, name: name ? name[1] : '(anonymous)', lines: bodyLines.length })
        }
        i = j
        break
      }
    }
    i++
  }
  return results
}

function walk(dir) {
  const files = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) files.push(...walk(full))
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

const violations = []
const passed = []

for (const file of files) {
  const rel = relative(ROOT, file)
  const content = readFileSync(file, 'utf8')
  const fileViolations = []

  const namingError = checkNaming(rel)
  if (namingError) fileViolations.push(namingError)

  const lines = countLines(content)
  if (lines > RULES.MAX_COMPONENT_LINES) {
    fileViolations.push(`Строк в файле: ${lines} (лимит ${RULES.MAX_COMPONENT_LINES})`)
  }

  const props = getPropCount(content)
  if (props > RULES.MAX_PROPS) {
    fileViolations.push(`Пропсов: ${props} (лимит ${RULES.MAX_PROPS})`)
  }

  const isUIFile = RULES.FORBIDDEN_STORAGE_IMPORTS.some(d => rel.includes(`/src/${d}/`))
  if (isUIFile && hasStorageImport(content)) {
    fileViolations.push(`Прямой импорт storage/ranks в UI-файле`)
  }

  const effects = getUseEffectCount(content)
  if (effects > 1) {
    fileViolations.push(`useEffect x${effects} — вынеси в отдельные хуки`)
  }

  for (const fn of getLongFunctions(content)) {
    fileViolations.push(
      `Функция \`${fn.name}\` (строка ${fn.line}): ${fn.lines} строк (лимит ${RULES.MAX_FUNCTION_LINES})`
    )
  }

  const anyLines = getAnyUsages(content)
  if (anyLines.length > 0) {
    fileViolations.push(
      `Тип \`any\` на строках: ${anyLines.join(', ')} — замени на конкретный тип`
    )
  }

  if (fileViolations.length > 0) violations.push({ file: rel, issues: fileViolations })
  else passed.push({ file: rel, lines })
}

const R = '\x1b[0m', RED = '\x1b[31m', GREEN = '\x1b[32m'
const YELLOW = '\x1b[33m', BOLD = '\x1b[1m', DIM = '\x1b[2m'

console.log(`\n${BOLD}=== Проверка по AGENTS.md ===${R}\n`)

if (violations.length === 0) {
  console.log(`${GREEN}${BOLD}Нарушений не найдено. Все правила соблюдены.${R}\n`)
} else {
  console.log(`${RED}${BOLD}Нарушения (${violations.length} файлов):${R}\n`)
  for (const { file, issues } of violations) {
    console.log(`  ${YELLOW}${BOLD}${file}${R}`)
    for (const issue of issues) console.log(`    ${RED}✗${R} ${issue}`)
    console.log()
  }
}

console.log(`${GREEN}${BOLD}Без нарушений (${passed.length} файлов):${R}`)
for (const { file, lines } of passed) {
  console.log(`  ${GREEN}✓${R} ${DIM}${file}${R} ${DIM}(${lines} строк)${R}`)
}

console.log(`\n${BOLD}Итого:${R} ${GREEN}${passed.length} OK${R}  ${violations.length > 0 ? RED : GREEN}${violations.length} нарушений${R}\n`)
process.exit(violations.length > 0 ? 1 : 0)
