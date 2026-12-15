import type { ContactItem } from './types'

export const site = {
  name: 'Babahle Mokone',
  location: 'Johannesburg',
  email: 'mokonebabzini@gmail.com',
  linkedin: 'https://www.linkedin.com/in/babahle/',
}

// Photo bookings go through BR Frames.
export const booking = {
  brand: 'BR Frames',
  email: 'brframesphotos@gmail.com',
  instagram: '@brframes.za',
}

export const contact: ContactItem[] = [
  { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { icon: 'linkedin', label: 'LinkedIn', value: 'babahle', href: site.linkedin },
  // TODO: Instagram row on Home. Decide first: personal account or @brframes.za?
]
