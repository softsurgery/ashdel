import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import { US_STATES } from '../lib/us-states'

async function seedStates() {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('seed:states is for development only and cannot run with NODE_ENV=production.')
  }

  const payload = await getPayload({ config })

  let created = 0
  let skipped = 0

  for (const state of US_STATES) {
    const name = state.label.replace(/\s*\([A-Z]{2}\)$/, '').trim()
    const code = state.value.trim().toUpperCase()

    const existing = await payload.find({
      collection: 'states',
      where: { code: { equals: code } },
      limit: 1,
      overrideAccess: true,
    })

    if (existing.docs.length > 0) {
      skipped += 1
      continue
    }

    await payload.create({
      collection: 'states',
      data: {
        name,
        code,
        isActive: true,
      },
      overrideAccess: true,
    })
    created += 1
  }

  payload.logger.info(`Seeded states: ${created} created, ${skipped} already existed.`)
  process.exit(0)
}

seedStates().catch((err) => {
  console.error('Failed to seed states:', err)
  process.exit(1)
})
