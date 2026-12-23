import { useState, type Ref } from 'react'
import type { Entry } from '@/content/portfolio'
import Icon from '@/components/ui/Icon'
import { glassSurface, mono, muted } from '@/components/ui/classes'

type EntryDialogProps = {
  dialog: Ref<HTMLDialogElement>
  entry: Entry | null
  onClose: () => void
}

function DialogBookCover({ cover, title }: { cover?: string; title: string }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="grid aspect-[2/3] w-24 shrink-0 place-items-center overflow-hidden rounded-md border border-line bg-panel sm:w-32">
      {cover && !failed ? (
        <img src={cover} alt={`Cover of ${title}`} onError={() => setFailed(true)} className="size-full object-contain" />
      ) : (
        <span className="p-2 text-center text-sm text-muted">Cover unavailable</span>
      )}
    </div>
  )
}

export default function EntryDialog({ dialog, entry, onClose }: EntryDialogProps) {
  return (
    <dialog ref={dialog} aria-labelledby="entry-title" onClose={onClose} className={`${glassSurface} m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl p-6 text-paper backdrop-blur-xl backdrop:bg-black/65 backdrop:backdrop-blur-sm motion-safe:open:animate-glass-in sm:p-8`}>
      <form method="dialog" className="flex justify-end">
        <button type="submit" autoFocus aria-label="Close details" className="grid size-11 place-items-center rounded-md hover:bg-hover"><Icon name="close" /></button>
      </form>
      <div className={entry?.kind === 'book' ? 'flex flex-col items-start gap-4 sm:flex-row sm:gap-5' : undefined}>
        {entry?.kind === 'book' && <DialogBookCover key={entry.cover ?? entry.title} cover={entry.cover} title={entry.title} />}
        <div className="min-w-0">
          {entry?.meta && <p className={`${mono} mb-3 ${muted}`}>{entry.meta}</p>}
          <h2 id="entry-title" className="wrap-break-word text-3xl leading-tight font-medium tracking-tight">{entry?.title}</h2>
          <p className="mt-4 text-base font-medium">{entry?.description}</p>
          <p className={`mt-3 text-base leading-relaxed ${muted}`}>{entry?.body}</p>
        </div>
      </div>
    </dialog>
  )
}
