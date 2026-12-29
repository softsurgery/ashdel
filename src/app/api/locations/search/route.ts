import { NextRequest, NextResponse } from 'next/server'

export interface LocationSuggestion {
  id: string
  label: string
  sublabel?: string
}

interface NominatimResult {
  place_id: number
  display_name: string
  address?: {
    house_number?: string
    road?: string
    city?: string
    town?: string
    village?: string
    hamlet?: string
    state?: string
    postcode?: string
  }
}

function formatSuggestion(item: NominatimResult): LocationSuggestion {
  const addr = item.address
  if (addr) {
    const street = [addr.house_number, addr.road].filter(Boolean).join(' ')
    const city = addr.city || addr.town || addr.village || addr.hamlet || ''
    const stateZip = [addr.state, addr.postcode].filter(Boolean).join(' ')
    const label = [street, city, stateZip].filter(Boolean).join(', ')
    if (label) {
      return {
        id: String(item.place_id),
        label,
        sublabel: item.display_name !== label ? item.display_name : undefined,
      }
    }
  }
  return {
    id: String(item.place_id),
    label: item.display_name,
  }
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim() ?? ''

  if (query.length < 2) {
    return NextResponse.json({ results: [] })
  }

  try {
    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('format', 'jsonv2')
    url.searchParams.set('addressdetails', '1')
    url.searchParams.set('countrycodes', 'us')
    url.searchParams.set('limit', '6')
    url.searchParams.set('q', query)

    const response = await fetch(url.toString(), {
      headers: {
        'User-Agent': 'ASHDEL-LLC-LaneQuote/1.0',
        Accept: 'application/json',
      },
      next: { revalidate: 300 },
    })

    if (!response.ok) {
      return NextResponse.json({ results: [] }, { status: 200 })
    }

    const data = (await response.json()) as NominatimResult[]
    const results = Array.isArray(data) ? data.map(formatSuggestion) : []

    return NextResponse.json({ results })
  } catch {
    return NextResponse.json({ results: [] }, { status: 200 })
  }
}
