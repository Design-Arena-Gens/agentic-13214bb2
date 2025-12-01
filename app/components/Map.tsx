'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const countryCoordinates: Record<string, [number, number]> = {
  'United States': [37.0902, -95.7129],
  'China': [35.8617, 104.1954],
  'Japan': [36.2048, 138.2529],
  'France': [46.2276, 2.2137],
  'Germany': [51.1657, 10.4515],
  'Brazil': [-14.2350, -51.9253],
  'India': [20.5937, 78.9629],
  'Australia': [-25.2744, 133.7751],
  'Canada': [56.1304, -106.3468],
  'Russia': [61.5240, 105.3188],
  'United Kingdom': [55.3781, -3.4360],
  'Mexico': [23.6345, -102.5528],
  'Italy': [41.8719, 12.5674],
  'Spain': [40.4637, -3.7492]
}

function MapUpdater({ selectedCountry }: { selectedCountry: string | null }) {
  const map = useMap()

  useEffect(() => {
    if (selectedCountry && countryCoordinates[selectedCountry]) {
      const coords = countryCoordinates[selectedCountry]
      map.setView(coords, 5, { animate: true })
    }
  }, [selectedCountry, map])

  return null
}

export default function Map({ selectedCountry }: { selectedCountry: string | null }) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)

    delete (L.Icon.Default.prototype as any)._getIconUrl
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    })
  }, [])

  if (!isClient) {
    return null
  }

  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      style={{ height: '100%', width: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {selectedCountry && countryCoordinates[selectedCountry] && (
        <Marker position={countryCoordinates[selectedCountry]}>
          <Popup>{selectedCountry}</Popup>
        </Marker>
      )}

      <MapUpdater selectedCountry={selectedCountry} />
    </MapContainer>
  )
}
