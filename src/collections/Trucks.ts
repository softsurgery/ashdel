import type { CollectionConfig } from 'payload'

export const Trucks: CollectionConfig = {
  slug: 'trucks',
  admin: {
    group: 'Fleet',
    useAsTitle: 'unitNumber',
    defaultColumns: [
      'unitNumber',
      'make',
      'model',
      'year',
      'status',
      'homeTerminal',
      'assignedDriver',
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
        { label: 'Maintenance', value: 'maintenance' },
        { label: 'Out of Service', value: 'out_of_service' },
        { label: 'Inactive', value: 'inactive' },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Vehicle Info',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'unitNumber',
                  type: 'text',
                  required: true,
                  unique: true,
                  admin: { width: '50%' },
                },
                { name: 'vin', label: 'VIN', type: 'text', unique: true, admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'licensePlate', type: 'text', admin: { width: '50%' } },
                {
                  name: 'plateState',
                  label: 'Plate State',
                  type: 'relationship',
                  relationTo: 'states',
                  admin: { width: '50%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'make', type: 'text', required: true, admin: { width: '33.33%' } },
                { name: 'model', type: 'text', required: true, admin: { width: '33.33%' } },
                { name: 'year', type: 'number', admin: { width: '33.33%' } },
              ],
            },
            {
              name: 'equipmentType',
              type: 'select',
              options: [
                { label: 'Sleeper Cab', value: 'sleeper_cab' },
                { label: 'Day Cab', value: 'day_cab' },
                { label: 'Dry Van Tractor', value: 'dry_van_tractor' },
                { label: 'Flatbed', value: 'flatbed' },
                { label: 'Reefer', value: 'reefer' },
              ],
            },
          ],
        },
        {
          label: 'Operations',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'ownershipType',
                  type: 'select',
                  defaultValue: 'company_owned',
                  admin: { width: '50%' },
                  options: [
                    { label: 'Company Owned', value: 'company_owned' },
                    { label: 'Leased', value: 'leased' },
                    { label: 'Owner-Operator', value: 'owner_operator' },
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
                {
                  name: 'assignedDriver',
                  type: 'relationship',
                  relationTo: 'drivers',
                  admin: { width: '50%' },
                },
                { name: 'odometerMiles', type: 'number', admin: { width: '50%' } },
              ],
            },
          ],
        },
        {
          label: 'Compliance',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'lastInspectionDate', type: 'date', admin: { width: '33.33%' } },
                { name: 'registrationExpiry', type: 'date', admin: { width: '33.33%' } },
                { name: 'insuranceExpiry', type: 'date', admin: { width: '33.33%' } },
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
