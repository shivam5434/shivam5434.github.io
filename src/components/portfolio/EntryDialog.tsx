import type { Ref } from 'react'
import type { Entry } from '@/content/portfolio'
import Icon from '@/components/ui/Icon'
import { glassSurface, mono, muted } from '@/components/ui/classes'

type EntryDialogProps = {
  dialog: Ref<HTMLDialogElement>
  entry: Entry | null
  onClose: () => void
}

export default function EntryDialog({ dialog, entry, onClose }: EntryDialogProps) {
  return (
    <dialog ref={dialog} aria-labelledby="entry-title" onClose={onClose} className={`${glassSurface} m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl p-6 text-paper backdrop-blur-xl backdrop:bg-black/65 backdrop:backdrop-blur-sm motion-safe:open:animate-glass-in sm:p-8`}>
      <form method="dialog" className="flex justify-end">
        <button type="submit" autoFocus aria-label="Close details" className="grid size-11 place-items-center rounded-md hover:bg-hover"><Icon name="close" /></button>
      </form>
      <p className={`${mono} mb-3 ${muted}`}>{entry?.meta}</p>
      <h2 id="entry-title" className="text-3xl leading-tight font-medium tracking-tight">{entry?.title}</h2>
      <p className="mt-4 text-base font-medium">{entry?.description}</p>
      <p className={`mt-3 text-base leading-relaxed ${muted}`}>{entry?.body}</p>
    </dialog>
  )
}
