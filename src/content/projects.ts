import type { ProjectItem } from './types'

// Selected work on Home, in design order.
// Only the facts that are settled so far. Add description, status, tag and
// icon yourself as you write the copy.
// The Homelab row: never publish IPs, ports or service details.
export const selectedWork: ProjectItem[] = [
  { title: 'Pro-Zaga', to: '/projects/pro-zaga' },
  { title: 'This portfolio', to: '/projects/portfolio' },
  { title: 'Homelab', icon: 'server', tag: 'infra' },
  { title: 'My photos', icon: 'camera' },
]
