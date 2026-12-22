import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'
import type { DriverApplication } from '@/payload-types'

const sendDriverApplicationEmail: CollectionAfterChangeHook<DriverApplication> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== 'create' || !doc.email) return doc

  let cvSummary = 'Not provided'
  if (doc.cv && typeof doc.cv === 'object' && 'filename' in doc.cv) {
    cvSummary = doc.cv.filename || 'Uploaded'
  } else if (typeof doc.cv === 'number') {
    cvSummary = `Media ID #${doc.cv}`
  }

  const summaryEntries: Array<[string, string | number | null | undefined]> = [
    ['Full Name', doc.fullName],
    ['Email', doc.email],
    ['Phone', doc.phone],
    ['Home City & State', doc.cityState],
    ['Preferred Terminal', doc.preferredTerminal],
    ['CDL-A Number', doc.cdlNumber],
    ['Issuing State', doc.cdlState],
    ['CDL-A Experience', doc.cdlExperience],
    ['Primary Endorsement', doc.primaryEndorsement],
    ['Clean MVR (Last 3 Years)', doc.cleanMvrLast3Years],
    ['Preferred Division', doc.preferredDivision],
    ['Position Type', doc.employmentType],
    ['Earliest Start Date', doc.availableStartDate],
    ['CV / Resume', cvSummary],
    ['Additional Notes', doc.coverNotes],
  ]

  const filtered = summaryEntries.filter(
    ([, val]) => val !== undefined && val !== null && val !== '',
  )
  const textRows = filtered.map(([label, val]) => `${label}: ${val}`).join('\n')
  const htmlRows = filtered
    .map(
      ([label, val]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#475569;font-weight:600;vertical-align:top;">${label}</td><td style="padding:6px 0;color:#0D1624;">${String(val)}</td></tr>`,
    )
    .join('')

  const recipients = [doc.email]
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_EMAIL !== doc.email) {
    recipients.push(process.env.ADMIN_EMAIL)
  }

  try {
    await req.payload.sendEmail({
      to: recipients,
      subject: `ASHDEL CDL-A Driver Application Received (#${doc.id})`,
      text: [
        `Hello ${doc.fullName},`,
        '',
        'Thank you for applying to drive with ASHDEL LLC. Here is a summary of your submitted application:',
        '',
        textRows,
        '',
        'Our recruiting & safety desk will review your application and contact you shortly.',
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0D1624;">
          <h2 style="color:#059669;">CDL-A Driver Application Received</h2>
          <p>Hello ${doc.fullName},</p>
          <p>Thank you for applying to drive with ASHDEL LLC. Here is a summary of your submitted application:</p>
          <table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
          <p style="font-size:12px;color:#64748b;">ASHDEL LLC &bull; Recruiting &amp; Safety Desk</p>
        </div>
      `,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to send driver application email' })
  }

  return doc
}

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
  hooks: {
    afterChange: [sendDriverApplicationEmail],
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
