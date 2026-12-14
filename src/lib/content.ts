import { getPayload } from 'payload'
import config from '@payload-config'
import type { Content } from '@/payload-types'

/**
 * Fetches a single document from the Payload `content` collection by slug (or list of candidate slugs).
 * Returns null if no matching document exists or if Payload is unavailable.
 */
export async function getContentBySlug(slugOrSlugs: string | string[]): Promise<Content | null> {
  const slugs = Array.isArray(slugOrSlugs) ? slugOrSlugs : [slugOrSlugs]
  if (slugs.length === 0) return null

  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'content',
      where: slugs.length === 1 ? { slug: { equals: slugs[0] } } : { slug: { in: slugs } },
      limit: 1,
    })

    return result.docs[0] ?? null
  } catch {
    return null
  }
}
