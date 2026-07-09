// Node/Express + TypeScript auth API (build variant 3)

export interface Auth {
  id: number
  name: string
  notes?: string
}

const items: Auth[] = []
let seq = 0

export function all(): Auth[] {
  return items
}

export function add(name: string): Auth {
  const item: Auth = { id: ++seq, name }
  items.push(item)
  return item
}
