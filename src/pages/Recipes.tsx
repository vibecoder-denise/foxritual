import { useState, useMemo } from 'react'
import { recipes } from '../data/recipes'
import type { Recipe } from '../data/recipes'
import { Clock, Flame, ChevronDown, ChevronUp } from 'lucide-react'
import GlassCard from '../components/GlassCard'
import FilterTabs from '../components/FilterTabs'

const CATEGORIES = ['все', 'завтрак', 'смузи', 'обед', 'десерт', 'перекус'] as const
const ORIGINS = ['все', 'русская', 'адаптировано'] as const

function RecipeCard({ recipe, expanded, onToggle }: { recipe: Recipe; expanded: boolean; onToggle: () => void }) {
  return (
    <GlassCard className="rounded-4xl overflow-hidden">
      <button onClick={onToggle} className="w-full text-left">
        <div className="flex gap-3 p-4">
          <img src={recipe.image} alt={recipe.title} className="w-20 h-20 rounded-2xl object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-medium text-chocolate-900 mb-0.5">{recipe.title}</h3>
            <p className="text-xs text-latte-600 font-light line-clamp-2 mb-1.5">{recipe.description}</p>
            <div className="flex items-center gap-3 text-[10px] text-latte-600">
              <span className="flex items-center gap-1"><Clock size={10} />{recipe.time}</span>
              <span className="flex items-center gap-1"><Flame size={10} />{recipe.calories}</span>
            </div>
          </div>
          {expanded ? <ChevronUp size={16} className="text-latte-600" /> : <ChevronDown size={16} className="text-latte-600" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-latte-300/30 pt-3">
          <div className="mb-3">
            <p className="text-xs text-latte-600 font-light mb-1">Ингредиенты</p>
            <ul className="space-y-0.5">
              {recipe.ingredients.map((ing: string, i: number) => (
                <li key={i} className="text-xs text-chocolate-900 font-light flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-chocolate-400 flex-shrink-0" />
                  {ing}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs text-latte-600 font-light mb-1">Приготовление</p>
            <ol className="space-y-1">
              {recipe.steps.map((step: string, i: number) => (
                <li key={i} className="text-xs text-chocolate-900 font-light flex gap-2">
                  <span className="text-latte-600 flex-shrink-0">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          <div className="flex gap-1.5 mt-3 flex-wrap">
            {recipe.tags.map((t: string) => (
              <span key={t} className="text-[9px] bg-cream-200 text-cream-800 px-2 py-0.5 rounded-full">{t}</span>
            ))}
          </div>
        </div>
      )}
    </GlassCard>
  )
}

export default function Recipes() {
  const [category, setCategory] = useState('все')
  const [origin, setOrigin] = useState('все')
  const [expanded, setExpanded] = useState<string | null>(null)

  const filtered = useMemo(
    () => recipes.filter(r => {
      if (category !== 'все' && r.category !== category) return false
      if (origin === 'русская' && !r.isRussian) return false
      if (origin === 'адаптировано' && !r.tags.includes('адаптировано')) return false
      return true
    }),
    [category, origin]
  )

  return (
    <div className="px-5 pt-6 pb-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-serif font-light text-chocolate-900 mb-1">Clean Eating</h1>
      <p className="text-sm text-latte-600 font-light mb-5">Рецепты без запрещёнки</p>

      <div className="mb-4">
        <FilterTabs
          items={CATEGORIES.map(c => ({ id: c, label: c === 'все' ? 'Все' : c }))}
          active={category}
          onChange={setCategory}
        />
        <div className="flex gap-2 mt-2">
          {ORIGINS.map(o => (
            <button
              key={o}
              onClick={() => setOrigin(o)}
              className={`px-3 py-1 rounded-full text-[10px] transition-all duration-200 ${
                origin === o
                  ? 'bg-khaki-200 text-khaki-700 font-medium'
                  : 'bg-khaki-100/50 text-khaki-600 font-light hover:bg-khaki-100'
              }`}
            >
              {o === 'все' ? 'Все' : o === 'русская' ? 'Русская кухня' : 'Адаптировано'}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(recipe => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            expanded={expanded === recipe.id}
            onToggle={() => setExpanded(expanded === recipe.id ? null : recipe.id)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10">
          <p className="text-sm text-latte-600 font-light">Рецепты не найдены</p>
        </div>
      )}
    </div>
  )
}
