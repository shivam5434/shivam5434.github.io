export const homeBio = 'Backend Engineer, i love to study Operating System internals, Distributed systems, networking. This is where I share what I’m building, writing, and reading.'

export const aboutParagraphs = [
  'I work at the intersection of design and code. I like understanding how a product works all the way through, from what happens when you click a button to how it feels when something goes wrong.',
  'Away from the screen, I collect book recommendations, take long walks, and keep a notebook for ideas that don’t have a home yet.',
]

export type Entry = { title: string; meta: string; description: string; body: string }

export const projects = [
  { title: 'From First Principles', meta: 'DEVELOPER TOOLS', description: 'A calmer way to understand what your systems are doing.', body: 'Signal Room is a concept for an observability workspace that puts the most useful clues first. The prototype explores how a timeline, service map, and incident notes can help someone pick up an investigation without losing context.' },
  { title: 'Commonplace', meta: 'PERSONAL KNOWLEDGE', description: 'A small digital home for the ideas worth keeping.', body: 'Commonplace is a notebook concept for saving passages, making connections, and revisiting ideas. Instead of asking you to organize everything up front, it lets patterns emerge as you write.' },
]

export const notes = [
  { title: 'In praise of boring software', meta: 'ENGINEERING · 3 MIN READ', description: 'On choosing tools that leave room for the actual work.', body: 'A familiar tool gives you a good idea of what will break and how to fix it. That doesn’t mean you should never try anything new. It means novelty has to earn the attention it asks for. Start with what you know, pay attention to where it falls short, and experiment there.' },
  { title: 'A small case for building in public', meta: 'PROCESS · 2 MIN READ', description: 'Share what you tried, not just what worked.', body: 'A polished announcement rarely explains the decisions that made a project interesting. A rough sketch, a discarded approach, or a question you haven’t answered yet can be more useful to someone doing similar work.' },
  { title: 'The little things are the thing', meta: 'DESIGN · 2 MIN READ', description: 'What empty states and error messages tell us about a product.', body: 'The most revealing parts of a product are the moments when it has nothing to show, or when something goes wrong. A good empty state tells you what belongs there. A good error tells you what happened and what you can do next.' },
]

const books = [
  { title: 'A Philosophy of Software Design', meta: 'JOHN OUSTERHOUT', description: 'On the accumulation of complexity.', body: 'A useful reminder to judge an abstraction by how much complexity it hides, not by how little code it contains.' },
  { title: 'The Creative Act', meta: 'RICK RUBIN', description: 'On paying closer attention.', body: 'The parts I return to are about noticing: what gets your attention before you know why, and what changes when you make time to look again.' },
  { title: 'Braiding Sweetgrass', meta: 'ROBIN WALL KIMMERER', description: 'On reciprocity and the living world.', body: 'Kimmerer brings botany and Indigenous knowledge into conversation, asking what it means to give back to the places that sustain us.' },
]

export const shelfGroups: { label: string; entries: Entry[] }[] = [
  { label: 'Papers', entries: [] },
  { label: 'Books', entries: books },
]

export const experience = [
  { role: 'I am still a college student you can hire me, pleaseeeeeeee!', place: '', date: '', text: '', },
  // { role: 'Product engineer', place: 'Studio North', date: '2020 — 2023', text: 'Worked with a small product team on design systems, interfaces, and internal tools.' },
]

export const email = 'amshivam9812@gmail.com'
