// Island for /styles: pick a cabinet door style, a color and hardware (drawn over the real
// sample-door photo), or browse flooring. No prices here. The sticky bar sends people to the
// ballpark tools or to /book with their picks as the message.
import { useState } from 'preact/hooks'
import { CONFIG } from '../config'
import type { CabinetLine } from '../config'
import { labelOf, sendToBook, summaryText } from './planner/kit'

const S = CONFIG.styles
const C = S.cabinets
const HW = C.hardware

type Tab = 'cabinets' | 'floors'

// ── Hardware, drawn in an SVG laid over the door photo ──
// The viewBox is 100 wide; every sample door has the drawer front in the top ~21% and the
// door below it, so one set of positions works for all 13.
const DRAWER_Y = 0.105 // drawer front centre, as a fraction of the photo height
const DOOR_Y = 0.335 // where the door pull sits (top corner of the door, opposite the hinge)
const DOOR_X = 91

function Hardware({ shape, color, ratio }: { shape: string; color: string; ratio: number }) {
  if (shape === 'none') return null
  const H = 100 * ratio
  const dy = H * DRAWER_Y
  const py = H * DOOR_Y
  const knob = (cx: number, cy: number) => (
    <g>
      <circle cx={cx + 0.5} cy={cy + 0.9} r={3.3} fill="#000" opacity="0.28" />
      <circle cx={cx} cy={cy} r={3.2} fill={color} />
      <circle cx={cx - 0.9} cy={cy - 1} r={1.1} fill="#fff" opacity="0.28" />
    </g>
  )
  return (
    <svg viewBox={`0 0 100 ${H}`} class="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      {shape === 'knob' && (
        <>
          {knob(50, dy)}
          {knob(DOOR_X, py)}
        </>
      )}
      {shape === 'bar' && (
        <>
          <rect x={36.5} y={dy - 0.4} width={28} height={2.6} rx={1.3} fill="#000" opacity="0.26" />
          <rect x={36} y={dy - 1.3} width={28} height={2.6} rx={1.3} fill={color} />
          <rect x={37} y={dy - 1} width={26} height={0.7} rx={0.35} fill="#fff" opacity="0.25" />
          <rect x={DOOR_X - 0.4} y={py - 4.5} width={2.6} height={26} rx={1.3} fill="#000" opacity="0.26" />
          <rect x={DOOR_X - 1.3} y={py - 5} width={2.6} height={26} rx={1.3} fill={color} />
          <rect x={DOOR_X - 1} y={py - 4} width={0.7} height={24} rx={0.35} fill="#fff" opacity="0.25" />
        </>
      )}
      {shape === 'cup' && (
        <>
          <path d={`M 39.5 ${dy - 1.6} h 22 a 11 7.4 0 0 1 -22 0 z`} fill="#000" opacity="0.26" />
          <path d={`M 39 ${dy - 2.4} h 22 a 11 7.4 0 0 1 -22 0 z`} fill={color} />
          <rect x={39} y={dy - 2.9} width={22} height={1.2} rx={0.6} fill={color} />
          <rect x={40} y={dy - 2.7} width={20} height={0.5} rx={0.25} fill="#fff" opacity="0.28" />
          {knob(DOOR_X, py)}
        </>
      )}
    </svg>
  )
}

const stepLabel = 'block text-xs font-semibold tracking-widest uppercase text-warm-700 mb-3'
const chip = (on: boolean) =>
  `px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${on ? 'bg-warm-700 border-warm-700 text-white' : 'bg-white border-warm-200 text-stone-700 hover:border-warm-400'}`

function Cabinets({ line, setLine, shape, setShape, finish, setFinish }: {
  line: CabinetLine
  setLine: (l: CabinetLine) => void
  shape: string
  setShape: (s: string) => void
  finish: string
  setFinish: (s: string) => void
}) {
  const linesFor = (door: string) => C.lines.filter((l) => l.door === door)
  const colors = linesFor(line.door)
  const finishColor = HW.finishes.find((f) => f.key === finish)?.color ?? '#1f1d1b'
  const door = line.doorPhoto
  const [step, setStep] = useState('door')

  const kitchen = line.kitchens[0]
  const stepTabs: [string, string][] = [['door', 'Door style'], ['color', 'Color'], ['hardware', 'Hardware']]
  const panel = (k: string) => (step === k ? '' : 'hidden md:block')

  return (
    <div>
      <div class="grid md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-6 md:gap-12 items-start">
        {/* Always-on preview: a kitchen in the chosen line, with the real sample door (and the
            chosen hardware drawn on it) set over its corner. Stays pinned while you pick. */}
        <div class="[@media(min-height:740px)]:sticky top-[3.4rem] md:top-48 z-20 -mx-4 px-4 pt-3 pb-2 md:m-0 md:p-0 bg-warm-50">
          <div class="relative">
            <div class="rounded-2xl overflow-hidden border border-warm-100 bg-warm-100 shadow-sm aspect-[2/1] md:aspect-[16/10]">
              <img key={kitchen.src} src={kitchen.src} alt={kitchen.alt} width={kitchen.w} height={kitchen.h} class="w-full h-full object-cover" decoding="async" />
            </div>
            <div class="flex items-start gap-4 md:gap-6 pl-3 md:pl-6">
              <div class="relative -mt-28 md:-mt-44 w-24 md:w-44 shrink-0 rounded-sm bg-white p-1 md:p-1.5 shadow-[0_10px_30px_-8px_rgba(45,31,21,0.55)]">
                <div class="relative overflow-hidden" style={`aspect-ratio:${door.w}/${door.h}`}>
                  <img key={door.src} src={door.src} alt={door.alt} width={door.w} height={door.h} class="absolute inset-0 w-full h-full object-cover" decoding="async" />
                  <Hardware shape={shape} color={finishColor} ratio={door.h / door.w} />
                </div>
              </div>
              <div class="min-w-0 pt-2 md:pt-4" aria-live="polite">
                <div class="font-heading text-xl md:text-3xl font-bold text-stone-900 leading-tight">{line.name}</div>
                <p class="text-xs md:text-sm text-stone-600 mt-0.5 md:mt-1">
                  {labelOf(C.doorStyles, line.door)} door · {line.wood}
                </p>
              </div>
            </div>
          </div>
          {/* Phones: one set of options at a time, so the picture never leaves the screen. */}
          <div role="tablist" aria-label="What to change" class="md:hidden mt-3 grid grid-cols-3 gap-1 rounded-xl bg-warm-100 p-1">
            {stepTabs.map(([k, label]) => (
              <button type="button" role="tab" aria-selected={step === k} onClick={() => setStep(k)} class={`py-2 rounded-lg text-sm font-semibold border-0 cursor-pointer transition-colors ${step === k ? 'bg-white text-warm-900 shadow-sm' : 'bg-transparent text-stone-600'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div class="md:space-y-8">
          <div class={panel('door')}>
            <span class={`hidden md:block ${stepLabel}`}>{C.steps.door}</span>
            <div role="radiogroup" aria-label="Door style" class="grid grid-cols-2 gap-3">
              {C.doorStyles.map((d) => {
                const on = line.door === d.key
                const sample = linesFor(d.key)[0]
                return (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => {
                      if (!on) setLine(sample)
                      setStep('color')
                    }}
                    class={`flex items-center gap-3 text-left rounded-xl border p-2.5 pr-3 transition-colors cursor-pointer ${on ? 'border-warm-700 bg-warm-100 ring-1 ring-warm-700' : 'border-warm-200 bg-white hover:border-warm-400'}`}
                  >
                    <img src={sample.doorPhoto.src} alt="" width={sample.doorPhoto.w} height={sample.doorPhoto.h} class="w-10 h-16 object-cover rounded-sm shrink-0 border border-warm-100" loading="lazy" />
                    <span>
                      <span class="block text-sm font-semibold text-stone-900 leading-tight">{d.label}</span>
                      <span class="hidden sm:block text-xs text-stone-500 mt-0.5 leading-snug">{d.desc}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          <div class={panel('color')}>
            <span class={`hidden md:block ${stepLabel}`}>{C.steps.color}</span>
            <div role="radiogroup" aria-label="Color or wood" class="flex flex-wrap gap-x-3 gap-y-4">
              {colors.map((l) => {
                const on = l.key === line.key
                return (
                  <button type="button" role="radio" aria-checked={on} onClick={() => setLine(l)} class="group w-[4.6rem] flex flex-col items-center justify-start cursor-pointer bg-transparent border-0 p-0 pt-1 text-center">
                    <span class={`block mx-auto w-14 h-14 rounded-full overflow-hidden border-2 transition-all ${on ? 'border-warm-700 ring-2 ring-warm-700 ring-offset-2 ring-offset-warm-50' : 'border-warm-200 group-hover:border-warm-400'}`}>
                      {/* A close crop of the door's centre panel reads as a color chip. */}
                      <img src={l.doorPhoto.src} alt="" class="w-full h-full object-cover scale-[2.4]" style="object-position: 50% 62%" loading="lazy" />
                    </span>
                    <span class={`block mt-1.5 text-[11px] leading-tight ${on ? 'font-semibold text-stone-900' : 'text-stone-600'}`}>{l.name.replace(' Shaker', '')}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div class={panel('hardware')}>
            <span class={`hidden md:block ${stepLabel}`}>{C.steps.hardware}</span>
            <div role="radiogroup" aria-label="Hardware shape" class="flex flex-wrap gap-2">
              {HW.shapes.map((s) => (
                <button type="button" role="radio" aria-checked={shape === s.key} onClick={() => setShape(s.key)} class={chip(shape === s.key)}>
                  {s.label}
                </button>
              ))}
            </div>
            {shape !== 'none' && (
              <div role="radiogroup" aria-label="Hardware finish" class="flex flex-wrap gap-2 mt-3">
                {HW.finishes.map((f) => {
                  const on = finish === f.key
                  return (
                    <button
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => setFinish(f.key)}
                      class={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full text-sm border transition-colors cursor-pointer ${on ? 'border-warm-700 bg-warm-100 font-semibold text-stone-900' : 'border-warm-200 bg-white text-stone-700 hover:border-warm-400'}`}
                    >
                      <span class="w-5 h-5 rounded-full border border-black/10" style={`background:${f.color}`}></span>
                      {f.label}
                    </button>
                  )
                })}
              </div>
            )}
            <p class="text-xs text-stone-500 mt-3">{HW.note}</p>
          </div>
        </div>
      </div>

      <div class="mt-14 md:mt-20">
        <h2 class="font-heading text-3xl md:text-4xl font-bold text-stone-900">{C.galleryHeadline}</h2>
        <p class="text-stone-600 mt-2">{line.name}</p>
        <div class={`mt-6 grid gap-4 ${line.kitchens.length > 1 ? 'sm:grid-cols-2' : ''}`}>
          {line.kitchens.map((k, i) => (
            <img
              key={k.src}
              src={k.src}
              alt={k.alt}
              width={k.w}
              height={k.h}
              class={`w-full h-auto rounded-xl border border-warm-100 bg-warm-100 ${i === 0 && line.kitchens.length % 2 === 1 && line.kitchens.length > 1 ? 'sm:col-span-2' : ''}`}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <p class="text-xs text-stone-500 mt-3">{S.photoNote}</p>
      </div>

      <div class="mt-14 md:mt-20 bg-white rounded-2xl border border-warm-100 p-6 md:p-8">
        <h2 class="font-heading text-2xl md:text-3xl font-bold text-stone-900">{C.insideHeadline}</h2>
        <ul class="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-3 list-none p-0 m-0">
          {C.inside.map((t) => (
            <li class="flex gap-3 text-stone-700">
              <span class="mt-2 w-1.5 h-1.5 rounded-full bg-warm-500 shrink-0"></span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Floors({ picked, toggle }: { picked: string[]; toggle: (key: string) => void }) {
  const F = S.floors
  return (
    <div>
      <p class="text-stone-600 text-base md:text-lg max-w-3xl">{F.intro}</p>
      <div class="mt-10 space-y-14">
        {F.groups.map((g) => (
          <section>
            <h2 class="font-heading text-xl md:text-2xl font-bold text-stone-900">{g.title}</h2>
            <p class="text-stone-600 text-sm mt-1">{g.desc}</p>
            <div class="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {g.tiles.map((t) => {
                const on = picked.includes(t.key)
                return (
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(t.key)}
                    class={`group relative text-left rounded-xl overflow-hidden border bg-white p-0 cursor-pointer transition-shadow ${on ? 'border-warm-700 ring-2 ring-warm-700' : 'border-warm-100 hover:shadow-md'}`}
                  >
                    <img src={t.photo.src} alt={t.photo.alt} width={t.photo.w} height={t.photo.h} class="w-full aspect-[4/3] object-cover object-bottom" loading="lazy" decoding="async" />
                    <span class="flex items-center justify-between gap-2 px-3 py-2.5">
                      <span class="text-sm font-semibold text-stone-900 leading-tight">{t.name}</span>
                      <span class={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center text-[11px] ${on ? 'bg-warm-700 border-warm-700 text-white' : 'border-warm-300 text-transparent'}`} aria-hidden="true">
                        ✓
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        ))}
      </div>
      <p class="text-xs text-stone-500 mt-8">{S.photoNote}</p>
    </div>
  )
}

export default function StylePicker() {
  const [tab, setTab] = useState<Tab>('cabinets')
  const [line, setLine] = useState<CabinetLine>(C.lines[0])
  const [shape, setShape] = useState(HW.shapes[0].key)
  const [finish, setFinish] = useState(HW.finishes[0].key)
  const [floors, setFloors] = useState<string[]>([])

  const toggleFloor = (key: string) => setFloors((p) => (p.includes(key) ? p.filter((k) => k !== key) : [...p, key]))

  const floorNames = S.floors.groups.flatMap((g) => g.tiles.filter((t) => floors.includes(t.key)).map((t) => `${t.name} (${g.title.toLowerCase()})`))

  function sendSamples() {
    const rows: [string, string][] =
      tab === 'cabinets'
        ? [
            ['Cabinet door', labelOf(C.doorStyles, line.door)],
            ['Color', line.name],
            ['Hardware', shape === 'none' ? '' : `${labelOf(HW.shapes, shape)}, ${labelOf(HW.finishes, finish).toLowerCase()}`],
            ['Flooring', floorNames.join(', ')],
          ]
        : [['Flooring', floorNames.join(', ') || 'Not picked yet, would like to see samples']]
    sendToBook(summaryText(S.sampleTag, rows))
  }

  const ballparkHref = tab === 'cabinets' ? S.bar.cabinetsBallparkHref : S.bar.floorsBallparkHref

  return (
    <div>
      {/* Tab switch, pinned under the site header. */}
      <div class="sticky top-0 md:top-30 z-30 bg-warm-50/95 backdrop-blur-sm border-b border-warm-200">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div role="tablist" aria-label="Styles" class="inline-flex rounded-xl bg-warm-100 p-1">
            {S.tabs.map((t) => {
              const on = tab === t.key
              return (
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setTab(t.key as Tab)
                    document.getElementById('styles-top')?.scrollIntoView({ block: 'start' })
                  }}
                  class={`px-5 md:px-7 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer border-0 ${on ? 'bg-white text-warm-900 shadow-sm' : 'bg-transparent text-stone-600 hover:text-warm-800'}`}
                >
                  {t.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div id="styles-top" class="scroll-mt-16 md:scroll-mt-48 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 pb-28">
        {tab === 'cabinets' ? (
          <Cabinets line={line} setLine={setLine} shape={shape} setShape={setShape} finish={finish} setFinish={setFinish} />
        ) : (
          <Floors picked={floors} toggle={toggleFloor} />
        )}
      </div>

      {/* Sticky action bar. Sits above the phone bottom nav (h-16) on small screens. */}
      <div class="fixed left-0 right-0 bottom-16 md:bottom-0 z-40 bg-white/95 backdrop-blur-sm border-t border-warm-200 shadow-[0_-4px_10px_-2px_rgba(0,0,0,0.08)]">
        <div class="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 sm:gap-3">
          <p class="hidden md:block flex-1 text-sm text-stone-600 truncate" aria-live="polite">
            {tab === 'cabinets' ? (
              <>
                <span class="font-semibold text-stone-900">{line.name}</span>
                {shape !== 'none' && ` · ${labelOf(HW.shapes, shape)}, ${labelOf(HW.finishes, finish).toLowerCase()}`}
              </>
            ) : floors.length ? (
              <span class="font-semibold text-stone-900">{floors.length} floor{floors.length > 1 ? 's' : ''} picked</span>
            ) : (
              'Tap the floors you like'
            )}
          </p>
          <a href={ballparkHref} class="flex-1 md:flex-none text-center border border-warm-300 hover:border-warm-500 text-warm-800 px-4 sm:px-6 py-3 rounded-xl text-sm sm:text-base font-semibold no-underline whitespace-nowrap transition-colors">
            {S.bar.ballpark}
          </a>
          <button type="button" onClick={sendSamples} class="flex-1 md:flex-none bg-warm-700 hover:bg-warm-800 text-white px-4 sm:px-6 py-3 rounded-xl text-sm sm:text-base font-semibold whitespace-nowrap transition-colors cursor-pointer border-0">
            {S.bar.samples} <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}
