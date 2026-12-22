import type { CollectionConfig } from 'payload'

export const DriverApplications: CollectionConfig = {
  slug: 'driver-applications',
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: [
      'fullName',
      'email',
      'phone',
      'preferredTerminal',
      'cdlExperience',
      'preferredDivision',
      'createdAt',
    ],
  },
  access: {
    create: () => true,
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'fullName', type: 'text', required: true, admin: { width: '33.33%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '33.33%' } },
        { name: 'phone', type: 'text', required: true, admin: { width: '33.33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'cityState', type: 'text', required: true, admin: { width: '50%' } },
        {
          name: 'preferredTerminal',
          type: 'select',
          required: true,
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
        { name: 'cdlNumber', type: 'text', required: true, admin: { width: '33.33%' } },
        { name: 'cdlState', type: 'text', required: true, admin: { width: '33.33%' } },
        {
          name: 'cdlExperience',
          label: 'CDL-A Experience',
          type: 'select',
          required: true,
          admin: { width: '33.33%' },
          options: [
            { label: '1–2 years CDL-A', value: '1-2 years CDL-A' },
            { label: '2+ years CDL-A', value: '2+ years CDL-A' },
            { label: '5+ years CDL-A', value: '5+ years CDL-A' },
            { label: '10+ years CDL-A', value: '10+ years CDL-A' },
          ],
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
          required: true,
          admin: { width: '33.33%' },
          options: [
            { label: 'Standard CDL-A', value: 'Standard CDL-A' },
            { label: 'TWIC Card', value: 'TWIC Card' },
            { label: 'Hazmat (H/X)', value: 'Hazmat (H/X)' },
            { label: 'Tanker (N/T)', value: 'Tanker (N/T)' },
            { label: 'Doubles/Triples (T)', value: 'Doubles/Triples (T)' },
          ],
        },
        {
          name: 'cleanMvrLast3Years',
          label: 'Clean MVR (Last 3 Years)',
          type: 'select',
          required: true,
          admin: { width: '33.33%' },
          options: [
            { label: 'Yes', value: 'Yes' },
            { label: 'No', value: 'No' },
          ],
        },
        {
          name: 'preferredDivision',
          type: 'select',
          required: true,
          admin: { width: '33.33%' },
          options: [
            { label: "53' Dry Van FTL", value: "53' Dry Van FTL" },
            { label: 'Intermodal Rail Drayage', value: 'Intermodal Rail Drayage' },
            { label: 'Dedicated Contract Fleet', value: 'Dedicated Contract Fleet' },
          ],
        },
      ],
    },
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
          name: 'availableStartDate',
          type: 'text',
          required: true,
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'cv',
      label: 'CV / Resume',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'coverNotes',
      type: 'textarea',
    },
  ],
}
