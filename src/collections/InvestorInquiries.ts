import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'
import type { InvestorInquiry } from '@/payload-types'

const sendInvestorInquiryEmail: CollectionAfterChangeHook<InvestorInquiry> = async ({
  doc,
  operation,
  req,
}) => {
  if (operation !== 'create' || !doc.email) return doc

  const summaryEntries: Array<[string, string | number | null | undefined]> = [
    ['Full Name', doc.fullName],
    ['Company / Fleet Name', doc.companyName],
    ['Email', doc.email],
    ['Phone', doc.phone],
    ['Has Fleet', doc.hasFleet === 'no' ? 'No (Capital Investor)' : 'Yes'],
    ['Home Base (City & State)', doc.cityState],
    ['Number of Trucks', doc.truckCount],
    ['Equipment Type', doc.equipmentType],
    ['Trailer Ownership', doc.trailerOwnership],
    ['Number of Trailers', doc.trailerCount],
    ['Fleet Model Year', doc.fleetAge],
    ['Authority & Driver Status', doc.authorityStatus],
    ['Preferred Partnership Model', doc.partnershipModel],
    ['Preferred Freight Division', doc.preferredDivision],
    ['Preferred Operating Region', doc.preferredRegion],
    ['Availability Timeline', doc.availabilityTimeline],
    ['Target Weekly Gross / Truck', doc.targetWeeklyGross],
    ['Estimated Investment Amount', doc.investmentAmount],
    ['Preferred Investment Structure', doc.investmentStructure],
    ['Target Investment Horizon', doc.investmentHorizon],
    ['Target Funding Timeline', doc.fundingTimeline],
    ['Logistics / Fleet Investment Experience', doc.investmentExperience],
    ['Additional Notes', doc.additionalNotes],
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
      subject: `ASHDEL Fleet Partner & Investor Inquiry Received (#${doc.id})`,
      text: [
        `Hello ${doc.fullName},`,
        '',
        'Thank you for submitting your fleet partnership & investor inquiry with ASHDEL LLC. Here is a summary of your submission:',
        '',
        textRows,
        '',
        'Our fleet partnerships team will review your equipment profile and reach out shortly with matching lane opportunities.',
      ].join('\n'),
      html: `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0D1624;">
          <h2 style="color:#0284c7;">Fleet Partner &amp; Investor Inquiry Received</h2>
          <p>Hello ${doc.fullName},</p>
          <p>Thank you for submitting your fleet partnership &amp; investor inquiry with ASHDEL LLC. Here is a summary of your submission:</p>
          <table style="border-collapse:collapse;width:100%;font-size:14px;">${htmlRows}</table>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
          <p style="font-size:12px;color:#64748b;">ASHDEL LLC &bull; Fleet Partnerships &amp; Investor Relations</p>
        </div>
      `,
    })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Failed to send investor inquiry email' })
  }

  return doc
}

export const InvestorInquiries: CollectionConfig = {
  slug: 'investor-inquiries',
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: [
      'fullName',
      'companyName',
      'truckCount',
      'equipmentType',
      'partnershipModel',
      'availabilityTimeline',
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
    afterChange: [sendInvestorInquiryEmail],
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'fullName', type: 'text', required: true, admin: { width: '33.33%' } },
        { name: 'companyName', label: 'Company / Fleet Name', type: 'text', admin: { width: '33.33%' } },
        { name: 'email', type: 'email', required: true, admin: { width: '33.33%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text', required: true, admin: { width: '33.33%' } },
        {
          name: 'hasFleet',
          label: 'Do you currently have a fleet?',
          type: 'select',
          defaultValue: 'yes',
          admin: { width: '33.33%' },
          options: [
            { label: 'Yes', value: 'yes' },
            { label: 'No', value: 'no' },
          ],
        },
        {
          name: 'cityState',
          label: 'Home Base (City & State)',
          type: 'text',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'truckCount',
          label: 'Number of Trucks',
          type: 'number',
          min: 1,
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
        },
        {
          name: 'equipmentType',
          label: 'Primary Equipment Type',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: 'Class 8 Sleeper Tractor', value: 'Class 8 Sleeper Tractor' },
            { label: 'Day Cab Tractor', value: 'Day Cab Tractor' },
            { label: 'Box Truck / Straight Truck', value: 'Box Truck / Straight Truck' },
            {
              label: 'Mixed Fleet (Sleeper + Day Cab)',
              value: 'Mixed Fleet (Sleeper + Day Cab)',
            },
          ],
        },
        {
          name: 'fleetAge',
          label: 'Fleet Model Year',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: '2023 or Newer', value: '2023 or Newer' },
            { label: '2020 - 2022', value: '2020 - 2022' },
            { label: '2017 - 2019', value: '2017 - 2019' },
            { label: 'Mixed Model Years', value: 'Mixed Model Years' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'trailerOwnership',
          label: 'Trailer Ownership',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: 'Power-Only (No Trailers)', value: 'Power-Only (No Trailers)' },
            { label: '53ft Dry Van Trailers', value: '53ft Dry Van Trailers' },
            { label: 'Reefer Trailers', value: 'Reefer Trailers' },
            { label: 'Flatbed / Step-Deck', value: 'Flatbed / Step-Deck' },
            { label: 'Intermodal Chassis', value: 'Intermodal Chassis' },
          ],
        },
        {
          name: 'trailerCount',
          label: 'Number of Trailers',
          type: 'number',
          min: 0,
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
        },
        {
          name: 'authorityStatus',
          label: 'Authority & Driver Status',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: 'Own MC/DOT Authority + Drivers', value: 'Own MC/DOT Authority + Drivers' },
            {
              label: 'Own Trucks Only — Need ASHDEL Drivers & Authority',
              value: 'Own Trucks Only — Need ASHDEL Drivers & Authority',
            },
            {
              label: 'Lease-On Under ASHDEL Authority (With Drivers)',
              value: 'Lease-On Under ASHDEL Authority (With Drivers)',
            },
            {
              label: 'Passive Fleet Investor — Turnkey Management',
              value: 'Passive Fleet Investor — Turnkey Management',
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'partnershipModel',
          label: 'Preferred Partnership Model',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: 'Dedicated Lane Placement', value: 'Dedicated Lane Placement' },
            { label: 'Full Fleet Dispatch & Management', value: 'Full Fleet Dispatch & Management' },
            {
              label: 'Drop-and-Hook / Trailer Pool Program',
              value: 'Drop-and-Hook / Trailer Pool Program',
            },
            { label: 'Intermodal Rail Ramp Drayage', value: 'Intermodal Rail Ramp Drayage' },
            { label: 'Revenue-Share / Turnkey Lease-On', value: 'Revenue-Share / Turnkey Lease-On' },
          ],
        },
        {
          name: 'preferredDivision',
          label: 'Preferred Freight Division',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: "53' Dry Van FTL", value: "53' Dry Van FTL" },
            { label: 'Intermodal Rail Drayage', value: 'Intermodal Rail Drayage' },
            { label: 'Dedicated Contract Fleet', value: 'Dedicated Contract Fleet' },
            { label: 'Flexible / Highest Yield', value: 'Flexible / Highest Yield' },
          ],
        },
        {
          name: 'preferredRegion',
          label: 'Preferred Operating Region',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            {
              label: 'Midwest (Chicago / Orland Park, IL)',
              value: 'Midwest (Chicago / Orland Park, IL)',
            },
            { label: 'Gulf Coast (Houston, TX)', value: 'Gulf Coast (Houston, TX)' },
            { label: 'Midwest <-> Texas Corridor', value: 'Midwest <-> Texas Corridor' },
            { label: '48-State OTR', value: '48-State OTR' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'availabilityTimeline',
          label: 'Availability Timeline',
          type: 'select',
          admin: {
            width: '50%',
            condition: (data) => data?.hasFleet !== 'no',
          },
          options: [
            { label: 'Immediate (Ready Now)', value: 'Immediate (Ready Now)' },
            { label: 'Within 30 Days', value: 'Within 30 Days' },
            { label: '1-3 Months', value: '1-3 Months' },
            { label: '3+ Months / Planning Phase', value: '3+ Months / Planning Phase' },
          ],
        },
        {
          name: 'targetWeeklyGross',
          label: 'Target Weekly Gross / Truck',
          type: 'text',
          admin: {
            width: '50%',
            condition: (data) => data?.hasFleet !== 'no',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'investmentAmount',
          label: 'Estimated Investment Amount',
          type: 'select',
          admin: {
            width: '50%',
            condition: (data) => data?.hasFleet === 'no',
          },
          options: [
            { label: '$100,000.00 - $250,000.00', value: '$100,000.00 - $250,000.00' },
            { label: '$250,000.00 - $500,000.00', value: '$250,000.00 - $500,000.00' },
            { label: '$500,000.00 - $1,000,000.00', value: '$500,000.00 - $1,000,000.00' },
            { label: '$1,000,000.00+', value: '$1,000,000.00+' },
          ],
        },
        {
          name: 'investmentStructure',
          label: 'Preferred Investment Structure',
          type: 'select',
          admin: {
            width: '50%',
            condition: (data) => data?.hasFleet === 'no',
          },
          options: [
            {
              label: 'Truck Acquisition / Equipment Financing',
              value: 'Truck Acquisition / Equipment Financing',
            },
            { label: 'Fleet Expansion Equity', value: 'Fleet Expansion Equity' },
            {
              label: 'Revenue-Sharing / Fixed Return',
              value: 'Revenue-Sharing / Fixed Return',
            },
            { label: 'Open to Discussion', value: 'Open to Discussion' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'investmentHorizon',
          label: 'Target Investment Horizon',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet === 'no',
          },
          options: [
            { label: 'Short-term (6-12 months)', value: 'Short-term (6-12 months)' },
            { label: 'Medium-term (1-3 years)', value: 'Medium-term (1-3 years)' },
            { label: 'Long-term (3+ years)', value: 'Long-term (3+ years)' },
          ],
        },
        {
          name: 'fundingTimeline',
          label: 'Target Funding Timeline',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet === 'no',
          },
          options: [
            { label: 'Ready immediately', value: 'Ready immediately' },
            { label: 'Within 30-60 days', value: 'Within 30-60 days' },
            { label: 'Within 3-6 months', value: 'Within 3-6 months' },
            { label: 'Exploring options', value: 'Exploring options' },
          ],
        },
        {
          name: 'investmentExperience',
          label: 'Logistics / Fleet Investment Experience',
          type: 'select',
          admin: {
            width: '33.33%',
            condition: (data) => data?.hasFleet === 'no',
          },
          options: [
            { label: 'First-time investor', value: 'First-time investor' },
            { label: 'Invested in other industries', value: 'Invested in other industries' },
            {
              label: 'Experience in trucking / logistics',
              value: 'Experience in trucking / logistics',
            },
          ],
        },
      ],
    },
    {
      name: 'additionalNotes',
      label: 'Additional Fleet Details & Questions',
      type: 'textarea',
    },
  ],
}
