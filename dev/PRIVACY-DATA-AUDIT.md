# Privacy data inventory — Dev 11 (preliminary)
Date: 2026-11-30. Scope: Dev frontend and read-only review of shared worker code. No change to Testing, Stable or worker deployment.

| Processing | Data | Location / recipients | Retention / control | Proposed basis (requires review) |
|---|---|---|---|---|
| Local garage | Optional name, vehicle identifiers, records, images, documents, preferences | LocalStorage and per-vehicle IndexedDB | Until user/browser removal; export and deletion tools | Assess whether operator receives/processes data; necessary service processing if applicable |
| Parking | Coordinates, accuracy, timestamp, notes | Local storage | Until replacement/deletion | User-requested function; assess Art. 6 and device access rules |
| Interactive maps and reverse geocoding | Coordinates, IP, request metadata | OpenStreetMap/Nominatim | Provider terms pending | Optional, informed choice; assess consent and provider roles |
| Navigation/share/calendar | User-selected data | OS/browser and selected destination | Destination policies | User-requested action; assess each integration |
| Push | Subscription endpoint/keys, auth token on request, hashed key in KV, reminder timestamps | Cloudflare, browser/OS push provider | Dev code TTL 90 days on updates; DELETE endpoint; provider/log retention unverified | Evaluate consent or requested-service basis; permission alone is not GDPR consent |
| Hosting | IP and technical metadata | GitHub Pages | Verify logs and terms | Evaluate necessary operation / legitimate interest and balancing |
| Testing feedback (not Dev) | Report fields; IP-derived rate-limit hash | Cloudflare KV | Code TTL 90 days for reports, 48h for rate limiting | Separate Testing notice and basis needed |

## Release blockers
- Identify controller and privacy contact; determine applicable roles, processing purposes and bases; verify Art. 13 notice.
- Review Art. 28 agreements, provider roles, international transfers and safeguards, log retention, OSM/Nominatim policy and scaling.
- Assess applicable Italian device-storage rules, necessity, and optional permissions; no blanket cookie banner or generic consent assumption.
- Test erasure across multiple vehicles and IndexedDB, blocked tabs, offline/server failures, push races, export completeness and credential exclusion on iOS/Android.
- Backups are plaintext; encryption is a separate security improvement, not implemented.
- Dev is publicly accessible; do not use real personal data. Restrict access before broader testing.
- No final GDPR compliance claim. Consult qualified counsel before commercial publication.
