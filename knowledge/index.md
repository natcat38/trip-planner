# Trip Planner — Knowledge

The domain glossary and integration notes for a multi-user trip planner (itinerary and
multi-currency budget), deployed to Vercel + Neon via a gated GitHub Actions pipeline
(ADR-0001, ADR-0002). Code-level rules are in
[`docs/Trip_Planner_Tech_Scope.md`](../docs/Trip_Planner_Tech_Scope.md), product scope in
[`docs/Trip_Planner_Product_Scope.md`](../docs/Trip_Planner_Product_Scope.md), and decisions in
[`docs/adr/README.md`](../docs/adr/README.md).

## Domain

- [Trip](/domain/trip.md) — the owned aggregate: destinations, dates, base currency, budget.
- [Itinerary](/domain/itinerary.md) — days and activities under a trip.
- [Budget](/domain/budget.md) — minor-unit money + convert-on-read currency roll-up.
- [Sharing](/domain/sharing.md) — public read-only link + invited Collaborators (Phase 2).
- [Places](/domain/places.md) — the saved-places research tray under a trip (Phase 3).
- [Day generation](/domain/day-generation.md) — multi-option candidate day plans from the tray (Phase 3).

## Integrations

- [Auth & authorization](/integrations/auth.md) — Auth.js OAuth + the `requireTripAccess`/`requireTripOwner` no-bypass rule.
- [Mapbox](/integrations/mapbox.md) — server-side geocoding + map view.
- [Research sources](/integrations/research-sources.md) — keyless Overpass/OSM places + Wikivoyage guide prose.
- [Transit routing](/integrations/transit-routing.md) — keyless Transitous journeys + map deep-link fallback.
- [BYOK AI](/integrations/byok-ai.md) — user-supplied Groq/OpenRouter key, encrypted at rest, grounded use only.
- [Weather](/integrations/weather.md) — keyless Open-Meteo forecast, degrading to last year's actuals.
