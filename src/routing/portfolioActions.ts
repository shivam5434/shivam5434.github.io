import { useOutletContext } from 'react-router'
import type { Entry } from '@/content/portfolio'

export type PortfolioActions = {
  openEntry: (item: Entry, button: HTMLButtonElement) => void
  copyEmail: () => Promise<void>
  copyStatus: string
}

export function usePortfolioActions() {
  return useOutletContext<PortfolioActions>()
}
