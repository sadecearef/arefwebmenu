# Security Specification — AREF Web Menu Reviews

## 1. Data Invariants
1. Every document in `/reviews/{reviewId}` must have a valid document ID (`^[a-zA-Z0-9_\-]+$`, max 128 chars).
2. Reviews cannot contain arbitrary/shadow fields: keys must strictly be `['authorUid', 'authorName', 'rating', 'projectDomain', 'comment', 'language', 'status', 'createdAt']` plus optional `'authorAvatar'`.
3. If `authorAvatar` is present, it must be a string <= 45,000 chars matching either a safe `data:image/(png|jpeg|webp);base64,...` URI or an `https://` URL.
4. Only authenticated users with verified emails (`request.auth.token.email_verified == true`) can create or delete reviews.
5. `authorUid` on create must strictly equal `request.auth.uid`.
6. `createdAt` on create must strictly equal `request.time` (server timestamp).
7. `rating` must be an integer between `1` and `5`.
8. `projectDomain` must be one of `barberwebmenu.vercel.app`, `barberwebmenu2.vercel.app`, `rockrollsushi-az.surge.sh`, `japonikasushi-az.vercel.app`, `restaurantwebmenu.vercel.app`, or `arefwebmenu`.
9. `language` must be one of `az`, `tr`, `en`, `ru`.
10. `status` must be `'published'`.
11. Reviews contain no PII (no email, phone, or address fields).
12. Updates are disallowed (`allow update: if false;`) to eliminate update-gap vectors; authors or the verified admin (`arefvozz@gmail.com`) may delete reviews.
13. `allow get` and `allow list` explicitly evaluate `resource.data.status == 'published'`.
