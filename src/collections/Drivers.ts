import type { CollectionConfig } from 'payload'

export const Drivers: CollectionConfig = {
  slug: 'drivers',
  admin: {
    group: 'Fleet',
    useAsTitle: 'fullName',
    defaultColumns: [
      'fullName',
      'phone',
      'email',
      'employmentType',
      'homeTerminal',
      'status',
      'updatedAt',
    ],
  },
  access: {
    create: ({ req: { user } }) => Boolean(user),
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'active',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Onboarding', value: 'onboarding' },
        { label: 'On Leave', value: 'on_leave' },
        { label: 'Inactive', value: 'inactive' },
      ],
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      admin: { position: 'sidebar' },
    },
    {
      name: 'fullName',
      type: 'text',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
      unique: true,
      admin: { position: 'sidebar' },
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
      admin: { position: 'sidebar' },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Employment',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'employmentType',
                  type: 'select',
                  required: true,
                  admin: { width: '50%' },
                  options: [
                    { label: 'Company Driver (W-2)', value: 'Company Driver (W-2)' },
                    { label: 'Owner-Operator', value: 'Owner-Operator' },
                  ],
                },
                {
                  name: 'homeTerminal',
                  type: 'select',
                  admin: { width: '50%' },
                  options: [
                    { label: 'Orland Park, IL', value: 'Orland Park, IL' },
                    { label: 'Houston, TX', value: 'Houston, TX' },
                    { label: 'OTR / Flexible', value: 'OTR / Flexible' },
                  ],
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'hireDate', type: 'date', admin: { width: '50%' } },
                {
                  name: 'application',
                  label: 'Source Driver Application',
                  type: 'relationship',
                  relationTo: 'driver-applications',
                  admin: {
                    width: '50%',
                    description: 'Optional link to the original application if hired through the website.',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Licensing & Compliance',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'cdlNumber',
                  label: 'CDL Number',
                  type: 'text',
                  required: true,
                  unique: true,
                  admin: { width: '33.33%' },
                },
                {
                  name: 'cdlState',
                  label: 'CDL State',
                  type: 'relationship',
                  relationTo: 'states',
                  required: true,
                  admin: { width: '33.33%' },
                },
                {
                  name: 'cdlExpiry',
                  label: 'CDL Expiration',
                  type: 'date',
                  admin: { width: '33.33%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'primaryEndorsement',
                  label: 'Primary Endorsement',
                  type: 'select',
                  admin: { width: '50%' },
                  options: [
                    { label: 'Standard CDL-A', value: 'Standard CDL-A' },
                    { label: 'TWIC Card', value: 'TWIC Card' },
                    { label: 'Tanker (N/T)', value: 'Tanker (N/T)' },
                    { label: 'Doubles/Triples (T)', value: 'Doubles/Triples (T)' },
                  ],
                },
                {
                  name: 'medicalCardExpiry',
                  label: 'DOT Medical Card Expiration',
                  type: 'date',
                  admin: { width: '50%' },
                },
              ],
            },
          ],
        },
        {
          label: 'Assigned Equipment',
          fields: [
            {
              name: 'assignedTrucks',
              type: 'join',
              collection: 'trucks',
              on: 'assignedDriver',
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
