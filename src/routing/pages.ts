import pages from './pages.json'

export { pages }
export type Page = keyof typeof pages
export const pageIds = Object.keys(pages) as Page[]

export const navigation = ['about', 'work', 'projects', 'writing', 'shelf'] as const satisfies readonly Page[]
export const homeSections = ['projects', 'work', 'writing', 'shelf', 'connect'] as const satisfies readonly Exclude<Page, 'about'>[]
