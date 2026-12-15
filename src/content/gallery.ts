import type { GalleryPhoto } from './types'

// Titles only. Photos live in src/assets/photos once they're picked.
// Placeholders for now: swap in the real selection later.

export const personalWork: GalleryPhoto[] = [
  { title: 'Still water' },
  { title: 'Steel dancers' },
  { title: 'The dam' },
  { title: 'No. 28' },
  { title: 'Cable car' },
  { title: 'Market square' },
]

// Client work (BR Frames).
// DON'T PUBLISH until you have consent from the people in the photos,
// including a parent or guardian for the matric dance subject if she's under 18.
export const clientWork: GalleryPhoto[] = [
  { title: 'Matric dance' },
  { title: 'The details' },
  { title: '60th birthday' },
  { title: 'Family' },
  { title: 'Portraits' },
  { title: 'Celebrations' },
]
