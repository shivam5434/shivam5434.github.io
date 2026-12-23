import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { shelfGroups } from '@/content/portfolio'
import type { PortfolioActions } from '@/routing/portfolioActions'
import { glassSurface, muted, rule } from '@/components/ui/classes'
import BookCard from './BookCard'
import EntryRow from './EntryRow'

export default function Shelf({ onOpen }: { onOpen: PortfolioActions['openEntry'] }) {
  const id = useId()
  const [activeTab, setActiveTab] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = shelfGroups.length
    let next: number

    switch (event.key) {
      case 'ArrowLeft': next = (index - 1 + count) % count; break
      case 'ArrowRight': next = (index + 1) % count; break
      case 'Home': next = 0; break
      case 'End': next = count - 1; break
      default: return
    }

    event.preventDefault()
    setActiveTab(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Shelf categories" className={`${glassSurface} grid w-full max-w-xs grid-cols-2 gap-1 rounded-xl p-1`}>
        {shelfGroups.map(({ label }, index) => (
          <button
            key={label}
            ref={element => { tabs.current[index] = element }}
            id={`${id}-tab-${index}`}
            type="button"
            role="tab"
            aria-controls={`${id}-panel-${index}`}
            aria-selected={activeTab === index}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={event => handleTabKey(event, index)}
            className="min-h-11 rounded-lg px-3 text-sm font-semibold text-muted transition-colors hover:bg-hover hover:text-paper aria-selected:bg-honey aria-selected:text-canvas"
          >
            {label}
          </button>
        ))}
      </div>
      {shelfGroups.map(({ label, entries }, index) => (
        <div key={label} id={`${id}-panel-${index}`} role="tabpanel" aria-labelledby={`${id}-tab-${index}`} tabIndex={0} hidden={activeTab !== index} className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper">
          {activeTab === index && (entries.length === 0 ? (
            <p className={`border-y ${rule} px-3.5 py-3.5 text-sm ${muted} sm:px-4`}>No {label.toLowerCase()} listed yet.</p>
          ) : label === 'Books' ? (
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {entries.map((item, entryIndex) => <BookCard key={`${item.title}-${entryIndex}`} item={item} onOpen={onOpen} />)}
            </ul>
          ) : (
            <ul className={`divide-y divide-line border-y ${rule}`}>
              {entries.map(item => <EntryRow key={item.title} item={item} categoryOnly onOpen={onOpen} />)}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}
