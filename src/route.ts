import { trees } from './data/trees'

export type View = 'picture' | 'notes' | 'trees' | 'quiz'

export interface Route {
  view: View
  /** Missing when the URL names no tree, so the last one stays open. */
  treeId?: string
}

/** `#rowan`, `#rowan/notes`, `#trees` or `#quiz`. */
export const parseRoute = (hash: string): Route => {
  const [name, section] = hash.replace(/^#/, '').split('/')

  if (name === 'trees' || name === 'quiz') {
    return { view: name }
  }

  return {
    view: section === 'notes' ? 'notes' : 'picture',
    treeId: trees.find((tree) => tree.id === name)?.id,
  }
}

export const openRoute = (view: View, treeId: string) => {
  window.location.hash =
    view === 'trees' || view === 'quiz'
      ? view
      : view === 'notes'
        ? `${treeId}/notes`
        : treeId
}
