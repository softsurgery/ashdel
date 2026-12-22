import type { CollectionAfterChangeHook, CollectionConfig, Validate } from 'payload'
import type { LaneQuote } from '@/payload-types'
import { SERVICE_TYPE_LABELS } from '@/types/lane-quote'

function formatKeyValueRows(entries: Array<[string, string | number | null | undefined]>): string {
  return entries
    .filter(([, val]) => val !== undefined && val !== null && val !== '')
    .map(([label, val]) => `${label}: ${val}`)
    .join('\n')
}

function formatHtmlTable(entries: Array<[string, string | number | null | undefined]>): string {
  const rows = entries
    .filter(([, val]) => val !== undefined && val !== null && val !== '')
    .map(
      ([label, val]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#475569;font-weight:600;vertical-align:top;">${label}</td><td style="padding:6px 0;color:#0D1624;">${String(val)}</td></tr>`,
    )
    .join('')
  return `<table style="border-collapse:collapse;width:100%;font-size:14px;">${rows}</table>`
}

const sendSubmittedQuoteEmail: CollectionAfterChangeHook<LaneQuote> = async ({
  doc,
  previousDoc,
  operation,
  req,
}) => {
  const justSubmitted =
    doc.status === 'submitted' &&
    (operation === 'create' || previousDoc?.status !== 'submitted')

  if (!justSubmitted || !doc.requesterInfo?.email) return doc

  const reqInfo = doc.requesterInfo
  const ship = doc.shipmentDetails ?? {}
  const equipmentMap: Record<LaneQuote['serviceType'], Record<string, unknown> | undefined> = {
    dryvan: doc.dryVan,
    drayage: doc.drayage,
    dedicated: doc.dedicated,
    partner3pl: doc.partner3pl,
  }
  const activeEquipment = equipmentMap[doc.serviceType] ?? {}
  const equipmentEntries = Object.entries(activeEquipment).map(([key, val]) => [
    key,
    val as string | number | null | undefined,
  ]) as Array<[string, string | number | null | undefined]>

  const summaryEntries: Array<[string, string | number | null | undefined]> = [
    ['Requesting As', reqInfo.requesterType === 'company' ? 'Company' : 'Person'],
    ['Company Name', reqInfo.companyName],
    ['Contact Person', reqInfo.contactName],
    ['Full Name', reqInfo.fullName],
    ['Email', reqInfo.email],
    ['Phone', reqInfo.phone],
    ['Preferred Contact', reqInfo.preferredContactMethod],
    ['Service Type', SERVICE_TYPE_LABELS[doc.serviceType]],
    ['Customer / Shipper', ship.customer],
    ['Pickup Location', ship.pickupLocation],
    ['Delivery Location', ship.deliveryLocation],
    ['Pickup Date', ship.pickupDate],
    ['Delivery Date', ship.deliveryDate],
    ['Stops', ship.stops],
    ['Loaded Miles', ship.loadedMiles],
    ['Deadhead Miles', ship.deadheadMiles],
    ['Total Route Miles', ship.totalRouteMiles],
    [
      'Commodity',
      ship.commodityPreset === 'Other' ? ship.customCommodity : ship.commodityPreset,
    ],
    ['Weight (lbs)', ship.weightLbs],
    ['Special Handling', ship.specialHandling],
    ...equipmentEntries,
  ]

  const recipients = [reqInfo.email]
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_EMAIL !== reqInfo.email) {
    recipients.push(process.env.ADMIN_EMAIL)
  }

  try {
    await req.payload.sendEmail({
      to: recipients,
      subject: `ASHDEL Lane Quote Request Submitted (#${doc.id})`,
      text: [
        'Your freight quote request has been received. Summary of your submission:',
        '',
        formatKeyValueRows(summaryEntries),
        '',
        'Our admin & dispatch team will review your request and follow up shortly.',
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0D1624;">
          <h2 style="color:#0284c7;">Freight Quote Request Submitted</h2>
          <p>Thank you. Your lane quote request has been sent to our admin &amp; dispatch team. Here is a summary of your submitted details:</p>
          ${formatHtmlTable(summaryEntries)}
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
          <p style="font-size:12px;color:#64748b;">ASHDEL LLC &bull; Dispatch &amp; Operations</p>
        </div>
      `,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to send submitted lane quote email' })
  }

  return doc
}

const requiredWhenSubmitted: Validate = (value, { data }) => {
  if (data?.status === 'draft') return true
  if (value === undefined || value === null || value === '') {
    return 'This field is required when submitting a quote.'
  }
  return true
}

export const LaneQuotes: CollectionConfig = {
  slug: 'lane-quotes',
  admin: {
    useAsTitle: 'id',
    defaultColumns: [
      'status',
      'serviceType',
      'requesterInfo.requesterType',
      'requesterInfo.email',
      'shipmentDetails.customer',
      'shipmentDetails.pickupLocation',
      'shipmentDetails.deliveryLocation',
      'createdAt',
    ],
  },
  access: {
    create: () => true,
    read: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  hooks: {
    afterChange: [sendSubmittedQuoteEmail],
  },
  fields: [
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'submitted',
      admin: {
        position: 'sidebar',
      },
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Submitted', value: 'submitted' },
      ],
    },
    {
      name: 'draftToken',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
    {
      name: 'lastSavedStep',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'serviceType',
      type: 'select',
      required: true,
      defaultValue: 'dryvan',
      admin: {
        width: '50%',
      },
      options: [
        { label: "53' Dry Van Full Truckload (FTL)", value: 'dryvan' },
        { label: "53' Intermodal Rail Ramp Drayage (UIIA)", value: 'drayage' },
        { label: 'Dedicated Contract Fleet (2,500+ mi/wk)', value: 'dedicated' },
        { label: 'Partner 3PL / Overflow Brokerage', value: 'partner3pl' },
      ],
    },
    {
      name: 'requesterInfo',
      label: '1. Requester Information',
      type: 'group',
      fields: [
        {
          name: 'requesterType',
          label: 'Requesting As',
          type: 'radio',
          required: true,
          defaultValue: 'company',
          options: [
            { label: 'Company', value: 'company' },
            { label: 'Person', value: 'person' },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'companyName',
              type: 'text',
              admin: {
                width: '50%',
                condition: (data) => data?.requesterInfo?.requesterType === 'company',
              },
            },
            {
              name: 'contactName',
              type: 'text',
              admin: {
                width: '50%',
                condition: (data) => data?.requesterInfo?.requesterType === 'company',
              },
            },
            {
              name: 'fullName',
              type: 'text',
              admin: {
                width: '50%',
                condition: (data) => data?.requesterInfo?.requesterType === 'person',
              },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'email',
              type: 'email',
              required: true,
              admin: { width: '33.33%' },
            },
            {
              name: 'phone',
              type: 'text',
              validate: requiredWhenSubmitted,
              admin: { width: '33.33%' },
            },
            {
              name: 'preferredContactMethod',
              type: 'select',
              defaultValue: 'Email',
              admin: { width: '33.33%' },
              options: [
                { label: 'Email', value: 'Email' },
                { label: 'Phone', value: 'Phone' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'shipmentDetails',
      label: '2. Shipment & Route Details',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'customer',
              type: 'text',
              validate: requiredWhenSubmitted,
              admin: { width: '33.33%' },
            },
            {
              name: 'pickupLocation',
              type: 'text',
              validate: requiredWhenSubmitted,
              admin: { width: '33.33%' },
            },
            {
              name: 'deliveryLocation',
              type: 'text',
              validate: requiredWhenSubmitted,
              admin: { width: '33.33%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'pickupDate',
              type: 'text',
              validate: requiredWhenSubmitted,
              admin: { width: '33.33%' },
            },
            {
              name: 'deliveryDate',
              type: 'text',
              validate: requiredWhenSubmitted,
              admin: { width: '33.33%' },
            },
            {
              name: 'stops',
              type: 'number',
              validate: requiredWhenSubmitted,
              defaultValue: 1,
              min: 1,
              max: 25,
              admin: { width: '33.33%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'loadedMiles',
              type: 'number',
              validate: requiredWhenSubmitted,
              defaultValue: 1080,
              min: 1,
              max: 5000,
              admin: { width: '33.33%' },
            },
            {
              name: 'deadheadMiles',
              type: 'number',
              validate: requiredWhenSubmitted,
              defaultValue: 35,
              min: 0,
              max: 2000,
              admin: { width: '33.33%' },
            },
            {
              name: 'totalRouteMiles',
              type: 'number',
              admin: { width: '33.33%' },
            },
          ],
        },
        {
          type: 'row',
          fields: [
            {
              name: 'commodityPreset',
              type: 'select',
              validate: requiredWhenSubmitted,
              defaultValue: 'Retail & Consumer Goods',
              admin: { width: '33.33%' },
              options: [
                { label: 'Retail & Consumer Goods', value: 'Retail & Consumer Goods' },
                { label: 'Palletized General Freight', value: 'Palletized General Freight' },
                { label: 'Corrugated Packaging & Paper', value: 'Corrugated Packaging & Paper' },
                {
                  label: 'Intermodal Containerized Freight',
                  value: 'Intermodal Containerized Freight',
                },
                {
                  label: 'Industrial & Construction Materials',
                  value: 'Industrial & Construction Materials',
                },
                {
                  label: 'Municipal / Public Works Supply',
                  value: 'Municipal / Public Works Supply',
                },
                { label: 'Other', value: 'Other' },
              ],
            },
            {
              name: 'weightLbs',
              type: 'number',
              validate: requiredWhenSubmitted,
              defaultValue: 42000,
              min: 100,
              max: 80000,
              admin: { width: '33.33%' },
            },
            {
              name: 'specialHandling',
              type: 'select',
              defaultValue: 'None (Standard Dry Van)',
              admin: { width: '33.33%' },
              options: [
                { label: 'None (Standard Dry Van)', value: 'None (Standard Dry Van)' },
                { label: 'Drop-and-Hook Pool', value: 'Drop-and-Hook Pool' },
                { label: 'Liftgate Required', value: 'Liftgate Required' },
                { label: 'TWIC Escort / Port Access', value: 'TWIC Escort / Port Access' },
                {
                  label: 'JIT / Strict Appointment Window',
                  value: 'JIT / Strict Appointment Window',
                },
                { label: 'Hazmat / Placarded', value: 'Hazmat / Placarded' },
                { label: 'Team / Expedited', value: 'Team / Expedited' },
              ],
            },
          ],
        },
        {
          name: 'customCommodity',
          type: 'text',
          admin: {
            width: '50%',
            condition: (data) => data?.shipmentDetails?.commodityPreset === 'Other',
          },
        },
      ],
    },
    {
      type: 'tabs',
      admin: {
        components: {
          Field: '@/components/admin/ServiceTypeTabsField#ServiceTypeTabsField',
        },
      },
      tabs: [
        {
          label: "53' Dry Van FTL",
          fields: [
            {
              name: 'dryVan',
              label: "53' Dry Van Full Truckload (FTL)",
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'truckUnitNumber', type: 'text', admin: { width: '50%' } },
                    { name: 'tractorMakeModelYear', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'trailerNumber', type: 'text', admin: { width: '33.33%' } },
                    { name: 'trailerLength', type: 'text', admin: { width: '33.33%' } },
                    { name: 'trailerType', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'maxPayloadCapacity', type: 'number', admin: { width: '33.33%' } },
                    { name: 'fuelEfficiencyMpg', type: 'number', admin: { width: '33.33%' } },
                    { name: 'assignedDriver', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Intermodal Drayage',
          fields: [
            {
              name: 'drayage',
              label: "53' Intermodal Rail Ramp Drayage (UIIA)",
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'truckUnitNumber', type: 'text', admin: { width: '50%' } },
                    { name: 'tractorMakeModelYear', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'containerSize',
                      type: 'select',
                      defaultValue: "53'",
                      admin: { width: '50%' },
                      options: [
                        { label: "20' Standard Container", value: "20'" },
                        { label: "40' ISO / High-Cube", value: "40'" },
                        { label: "45' High-Cube", value: "45'" },
                        { label: "53' Domestic Container", value: "53'" },
                      ],
                    },
                    { name: 'containerType', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'chassisNumber', type: 'text', admin: { width: '33.33%' } },
                    { name: 'chassisType', type: 'text', admin: { width: '33.33%' } },
                    { name: 'axleConfiguration', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'maxPayloadCapacity', type: 'number', admin: { width: '33.33%' } },
                    { name: 'uiiaCompliance', type: 'text', admin: { width: '33.33%' } },
                    { name: 'assignedDriver', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Dedicated Fleet',
          fields: [
            {
              name: 'dedicated',
              label: 'Dedicated Contract Fleet (2,500+ mi/wk)',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'truckUnitNumber', type: 'text', admin: { width: '50%' } },
                    { name: 'tractorMakeModelYear', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'trailerNumber', type: 'text', admin: { width: '33.33%' } },
                    { name: 'trailerType', type: 'text', admin: { width: '33.33%' } },
                    { name: 'trailerLength', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'maxPayloadCapacity', type: 'number', admin: { width: '33.33%' } },
                    { name: 'fuelEfficiencyMpg', type: 'number', admin: { width: '33.33%' } },
                    {
                      name: 'ownershipStatus',
                      type: 'select',
                      defaultValue: 'Owned',
                      admin: { width: '33.33%' },
                      options: [
                        { label: 'Owned', value: 'Owned' },
                        { label: 'Leased', value: 'Leased' },
                      ],
                    },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'assignedDriver', type: 'text', admin: { width: '33.33%' } },
                    { name: 'weeklyMileageCapacity', type: 'number', admin: { width: '33.33%' } },
                    { name: 'fleetAvailability', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Partner 3PL',
          fields: [
            {
              name: 'partner3pl',
              label: 'Partner 3PL / Overflow Brokerage',
              type: 'group',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'carrierCompanyName', type: 'text', admin: { width: '50%' } },
                    { name: 'carrierMcDotNumber', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'truckUnitNumber', type: 'text', admin: { width: '50%' } },
                    { name: 'tractorType', type: 'text', admin: { width: '50%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'trailerType', type: 'text', admin: { width: '33.33%' } },
                    { name: 'trailerLength', type: 'text', admin: { width: '33.33%' } },
                    { name: 'maxPayloadCapacity', type: 'number', admin: { width: '33.33%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    { name: 'carrierInsuranceStatus', type: 'text', admin: { width: '33.33%' } },
                    { name: 'driverAvailability', type: 'text', admin: { width: '33.33%' } },
                    { name: 'truckAvailability', type: 'text', admin: { width: '33.33%' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
