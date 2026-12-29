import { NextRequest, NextResponse } from 'next/server'

interface Coords {
  lat: number
  lon: number
}

interface NominatimItem {
  lat: string
  lon: string
}

const METERS_PER_MILE = 1609.344

const TERMINALS: Array<{ id: 'OP, IL' | 'HOU, TX'; label: string; coords: Coords }> = [
  { id: 'OP, IL', label: 'Orland Park, IL (HQ)', coords: { lat: 41.6126, lon: -87.7989 } },
  { id: 'HOU, TX', label: 'Houston, TX (Terminal)', coords: { lat: 29.6989, lon: -95.2768 } },
]

async function geocode(query: string): Promise<Coords | null> {
  const url = new URL('https://nominatim.openstreetmap.org/search')
  url.searchParams.set('format', 'jsonv2')
  url.searchParams.set('countrycodes', 'us')
  url.searchParams.set('limit', '1')
  url.searchParams.set('q', query)

  const response = await fetch(url.toString(), {
    headers: {
      'User-Agent': 'ASHDEL-LLC-LaneQuote/1.0',
      Accept: 'application/json',
    },
    next: { revalidate: 3600 },
  })

  if (!response.ok) return null
  const data = (await response.json()) as NominatimItem[]
  if (!Array.isArray(data) || data.length === 0) return null

  const lat = Number(data[0].lat)
  const lon = Number(data[0].lon)
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null
  return { lat, lon }
}

function haversineMiles(a: Coords, b: Coords): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const R = 3958.7613 // Earth radius in miles
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lon - a.lon)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
  return R * c
}

async function routeDistanceMiles(waypoints: Coords[]): Promise<number | null> {
  if (waypoints.length < 2) return null
  try {
    const coordStr = waypoints.map((p) => `${p.lon},${p.lat}`).join(';')
    const url = `https://router.project-osrm.org/route/v1/driving/${coordStr}?overview=false`
    const response = await fetch(url, { next: { revalidate: 3600 } })
    if (!response.ok) return null
    const data = (await response.json()) as {
      routes?: Array<{ distance?: number }>
    }
    const meters = data.routes?.[0]?.distance
    if (typeof meters !== 'number' || !Number.isFinite(meters)) return null
    return Math.round(meters / METERS_PER_MILE)
  } catch {
    return null
  }
}

async function resolveMiles(waypoints: Coords[]): Promise<number> {
  const driving = await routeDistanceMiles(waypoints)
  if (driving !== null && driving >= 0) return driving

  let total = 0
  for (let i = 0; i < waypoints.length - 1; i++) {
    total += haversineMiles(waypoints[i], waypoints[i + 1])
  }
  return Math.max(0, Math.round(total * 1.15))
}

function parseStopsParam(raw: string | null): string[] {
  if (!raw) return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter((item) => item.length >= 3)
  } catch {
    return []
  }
}

export async function GET(request: NextRequest) {
  const from = request.nextUrl.searchParams.get('from')?.trim() ?? ''
  const to = request.nextUrl.searchParams.get('to')?.trim() ?? ''
  const stopQueries = parseStopsParam(request.nextUrl.searchParams.get('stops'))

  if (from.length < 3) {
    return NextResponse.json({ miles: null, deadheadMiles: null, nearestTerminal: null })
  }

  try {
    const [fromCoords, toCoords, ...stopCoordsRaw] = await Promise.all([
      geocode(from),
      to.length >= 3 ? geocode(to) : Promise.resolve(null),
      ...stopQueries.map((q) => geocode(q)),
    ])

    if (!fromCoords) {
      return NextResponse.json({ miles: null, deadheadMiles: null, nearestTerminal: null })
    }

    const stopCoords = stopCoordsRaw.filter((c): c is Coords => c !== null)

    const terminalDistancesPromise = Promise.all(
      TERMINALS.map(async (terminal) => ({
        id: terminal.id,
        label: terminal.label,
        miles: await resolveMiles([terminal.coords, fromCoords]),
      })),
    )

    const loadedMilesPromise = toCoords
      ? resolveMiles([fromCoords, ...stopCoords, toCoords]).then((m) => Math.max(1, m))
      : Promise.resolve(null)

    const [terminalDistances, loadedMiles] = await Promise.all([
      terminalDistancesPromise,
      loadedMilesPromise,
    ])

    const nearest = terminalDistances.reduce((min, cur) => (cur.miles < min.miles ? cur : min))

    return NextResponse.json({
      miles: loadedMiles,
      deadheadMiles: nearest.miles,
      nearestTerminal: nearest.id,
      terminalDistances: terminalDistances.map(({ id, miles }) => ({ id, miles })),
    })
  } catch {
    return NextResponse.json({ miles: null, deadheadMiles: null, nearestTerminal: null })
  }
}
