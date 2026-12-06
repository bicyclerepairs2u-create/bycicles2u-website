// Limits for photos attached to the public contact and sell-a-bike forms.
// Files are sent through a Vercel function, so they must stay under its 4.5 MB request limit.

export const VALID_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
]

export const MAX_FILE_SIZE = 4.5 * 1024 * 1024 // 4.5 MB
