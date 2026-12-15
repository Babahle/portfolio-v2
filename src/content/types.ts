// Shapes for the copy in src/content/*.ts.
// They mirror the props in the design system (ProjectRow, ContactRow, Navigation),
// so the content can be passed straight into the components.

export type IconName =
  | 'camera'
  | 'code'
  | 'git'
  | 'server'
  | 'mail'
  | 'linkedin'
  | 'instagram'
  | 'arrow-right'
  | 'arrow-up-right'

export interface NavItem {
  label: string
  to: string
}

export interface ContactItem {
  icon: IconName
  label: string
  value: string
  href: string
}

export interface TimelineEntry {
  year: number
  label: string
}

export interface ProjectItem {
  title: string
  icon?: IconName
  tag?: string
  /** Route for the case study. Leave out when there isn't one. */
  to?: string
  description?: string
  status?: string
}

export interface GalleryPhoto {
  title: string
}
