# Released Features

Features that have been implemented and shipped.

---

## 1. GPS Location (User-Initiated)

**Status:** Released (Aug 10, 2026)

Location detection is user-driven only: tap "Use my location" → permission requested in context → single fix + reverse geocode → stored as a search candidate. No auto-detect, no auto-set as active, no separate cache (store persistence covers restarts).

**Implementation:** `src/hooks/use-user-location.ts`, `src/components/user-location.tsx`, `src/app/(tabs)/location.tsx`

**Dependencies:** `expo-location`

---

[← Back to Index](./README.md)
