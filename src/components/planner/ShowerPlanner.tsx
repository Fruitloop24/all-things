// Planner for /showers: pick a style, set the shower floor size, pick tile, glass and extras,
// get a ballpark from CONFIG.showers.pricing. The result never shows below pricing.floor.
import { useState } from 'preact/hooks'
import { CONFIG } from '../../config'
import type { PriceRange, ShowerPricing } from '../../config'
import { Chips, MultiChips, PlannerCard, Slider, fieldLabel, labelOf, rangeText, roundTo, sendToBook, summaryText } from './kit'

const P = CONFIG.showers.planner
const PRICING: ShowerPricing = CONFIG.showers.pricing

/** Ballpark total: style start + size x (style rate + tile add) + glass + extras, held at the floor. */
export function ballpark(pricing: ShowerPricing, style: string, sqft: number, tile: string, glass: string, extras: string[]): PriceRange | null {
  const s = pricing.styles.find((x) => x.key === style)
  if (!s || !(sqft > 0)) return null
  const adds = [pricing.glass[glass], ...extras.map((k) => pricing.extras[k])]
  const t = pricing.tilePerSqFt[tile]
  const side = (k: 'low' | 'high') =>
    s.base[k] + sqft * (s.perSqFt[k] + (t ? t[k] : 0)) + adds.reduce((sum, a) => sum + (a ? a[k] : 0), 0)
  return {
    low: Math.max(pricing.floor.low, roundTo(side('low'), pricing.roundTo)),
    high: Math.max(pricing.floor.high, roundTo(side('high'), pricing.roundTo)),
  }
}

export default function ShowerPlanner() {
  const [style, setStyle] = useState(P.defaults.style)
  const [sqft, setSqft] = useState(P.defaults.sqft)
  const [tile, setTile] = useState(P.defaults.tile)
  const [glass, setGlass] = useState(P.defaults.glass)
  const [extras, setExtras] = useState<string[]>([])

  // Chips can be tapped off; fall back to the default so there is always a number.
  const s = style || P.defaults.style
  const t = tile || P.defaults.tile
  const g = glass || P.defaults.glass
  const bp = ballpark(PRICING, s, sqft, t, g, extras)
  const styleRow = P.styles.find((x) => x.key === s)
  const picked = P.extras.filter((e) => extras.includes(e.key)).map((e) => e.label)
  const line = `${labelOf(P.styles, s)} tile shower, about ${sqft} sq ft, ${labelOf(P.tiles, t).toLowerCase()} tile. Tearing out the old shower is included.`

  function send() {
    const rows: [string, string][] = [
      ['Style', labelOf(P.styles, s)],
      ['Shower floor', `about ${sqft} sq ft`],
      ['Tile', labelOf(P.tiles, t)],
      ['Glass', labelOf(P.glass, g)],
      ['Extras', picked.join(', ')],
      ['Ballpark', bp ? `${rangeText(bp)} (ballpark only)` : ''],
    ]
    sendToBook(summaryText('Shower Planner', rows))
  }

  return (
    <PlannerCard
      eyebrow={P.eyebrow}
      headline={P.headline}
      subheadline={P.subheadline}
      total={bp}
      line={line}
      text="Tell us about it and we will put a number on it."
      disclaimer={PRICING.disclaimer}
      onSend={send}
    >
      <div>
        <span class={fieldLabel}>Which style?</span>
        <Chips name="Style" options={P.styles} value={s} onChange={setStyle} />
        {styleRow && <p class="text-xs text-stone-500 mt-2">{styleRow.desc}</p>}
      </div>

      <Slider
        id="planner-shower-size"
        label="How big is the shower?"
        value={sqft}
        min={P.size.min}
        max={P.size.max}
        step={P.size.step}
        unit="sq ft"
        hint={P.sizeHint}
        onChange={setSqft}
      />

      <div>
        <span class={fieldLabel}>What kind of tile?</span>
        <Chips name="Tile" options={P.tiles} value={t} onChange={setTile} />
      </div>

      <div>
        <span class={fieldLabel}>Glass?</span>
        <Chips name="Glass" options={P.glass} value={g} onChange={setGlass} />
      </div>

      <div>
        <span class={fieldLabel}>Anything extra? Tap all that apply.</span>
        <MultiChips name="Extras" options={P.extras} value={extras} onChange={setExtras} />
      </div>
    </PlannerCard>
  )
}
