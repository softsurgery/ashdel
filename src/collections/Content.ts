import type { CollectionConfig } from 'payload'

export const Content: CollectionConfig = {
  slug: 'content',
  labels: {
    singular: 'Content',
    plural: 'Content',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Unique URL-friendly identifier (e.g., terms-and-conditions, terms-of-use, privacy-notice)',
      },
    },
    {
      name: 'eyebrow',
      type: 'text',
      admin: {
        description:
          'Optional uppercase label shown above the title (e.g., LEGAL & COMMERCIAL GOVERNANCE)',
      },
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
    },
  ],
}
