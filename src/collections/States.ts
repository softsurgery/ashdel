import type { CollectionConfig } from 'payload'

export const States: CollectionConfig = {
  slug: 'states',
  admin: {
    group: 'Reference',
    useAsTitle: 'name',
    defaultColumns: ['name', 'code', 'isActive', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'isActive',
      label: 'Active',
      type: 'checkbox',
      defaultValue: true,
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'State Info',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                  unique: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'code',
                  label: 'Code',
                  type: 'text',
                  required: true,
                  unique: true,
                  admin: {
                    width: '50%',
                    description: '2-letter USPS code, e.g. IL, TX',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Notes',
          fields: [
            {
              name: 'notes',
              type: 'textarea',
            },
          ],
        },
      ],
    },
  ],
}
