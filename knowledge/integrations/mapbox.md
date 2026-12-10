---
type: Integration
title: Mapbox
description: Server-side geocoding of activity places and a map view of pins.
resource: https://docs.mapbox.com/
tags: [integration, maps]
timestamp: 2026-12-10T00:00:00Z
---

# Schema

- **Geocoding** — when an [activity](/domain/itinerary.md) place is set, geocode the name to
  lat/lng and store it. `src/lib/geocode.ts` runs server-side only, with `MAPBOX_TOKEN`, which
  never reaches the browser. It never throws: a failed lookup just leaves the activity without
  a pin.
- **Map view** — a Mapbox GL map showing activity pins for the selected day/trip, with two-way
  highlight against the itinerary list. It renders with `NEXT_PUBLIC_MAPBOX_TOKEN`, a public
  token that is sent to the browser by design.
