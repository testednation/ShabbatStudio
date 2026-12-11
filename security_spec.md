# Security Specification — Zemiros Press Firestore Rules

## 1. Data Invariants
1. **Default Deny**: Any unmatched path (`/databases/{database}/documents/{document=**}`) denies all reads and writes.
2. **Owner-Only User Profiles (`/users/{userId}`)**: Only the verified user whose `request.auth.uid == userId` may `get`, `create`, or `update` their own profile; `list` and `delete` are denied.
3. **Bentcher Ownership & Sharing (`/bentchers/{bentcherId}`)**:
   - `get`: Allowed if `resource.data.isPublic == true` (direct share link) OR `request.auth.uid == resource.data.ownerId`.
   - `list`: Strictly restricted to `request.auth != null && resource.data.ownerId == request.auth.uid`. Unauthenticated or cross-user listing is denied.
   - `create` / `update` / `delete`: Requires verified email (`request.auth.token.email_verified == true`), valid document ID (`^[a-zA-Z0-9_-]+$`, `<= 128` chars), strict schema validation (`isValidBentcher`, including bounded `shabbatTimesNote`, `coverImageStyle` enum, and `showKidsPrompts` bool), server timestamps (`request.time`), immutable `ownerId`/`id`/`createdAt`, and allowlisted update actions (`affectedKeys().hasOnly(...)`).
   - **No Base64 Images in Cloud**: Uploaded cover photos (`coverImageDataUrl`) stay strictly in browser `localStorage` and are rejected by `hasOnly(...)` if sent to Firestore.
4. **Community Melody Exchange (`/community_melodies/{melodyId}`)**:
   - `get`: Allowed when `resource.data.isPublic == true` or `request.auth.uid == resource.data.ownerId`.
   - `list`: Allowed ONLY when query constrains `resource.data.isPublic == true` (and never exposes private drafts).
   - `create`: Requires verified user (`isVerifiedUser()`), `incoming().id == melodyId`, `incoming().ownerId == request.auth.uid`, `incoming().isPublic == true`, strict `hasAll`/`hasOnly` via `isValidCommunityMelody`, `tempoBpm` in `[40, 200]`, bounded strings, `notes` list size `1..64` with map elements, and `createdAt == request.time && updatedAt == request.time`.
   - `update`: Denied (`allow update: if false;`) — community melodies are immutable once published; owners delete and republish if needed.
   - `delete`: Allowed only for verified owner (`isVerifiedUser() && existing().ownerId == request.auth.uid`).
5. **No PII in Shared Documents**: Neither `/bentchers` nor `/community_melodies` stores email addresses, phone numbers, or addresses.

## 2. Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Identity Spoofing on Create**: `POST /bentchers/b1` or `POST /community_melodies/m1` with `ownerId: "victim_uid"`.
2. **Shadow Field Injection**: Sending `coverImageDataUrl`, `isAdmin: true`, or `role: "admin"` to `/bentchers` or `/community_melodies`.
3. **Unverified Email Write**: Creating or deleting a bentcher or community melody with `email_verified: false`.
4. **Client Timestamp Forgery**: Setting `createdAt` or `updatedAt` to a client timestamp instead of `request.time`.
5. **Immutable Owner Tampering**: Updating `ownerId`, `id`, or `createdAt` on `/bentchers`.
6. **ID Poisoning**: Document IDs or `songId` containing special characters or exceeding 128/80 chars.
7. **Oversized String / Value Poisoning**: `dedicationText > 1200`, `shabbatTimesNote > 120`, `composerNote > 400`, or `tempoBpm` outside `40..200`.
8. **Array Exhaustion**: `selectedSongIds > 50`, `customSongs > 15`, or `notes` empty or `> 64`.
9. **Enum Bypass**: Invalid `nusach`, `theme`, `coverImageStyle`, `timeSignature`, or `instrumentProfile`.
10. **Private Bentcher Theft**: `GET /bentchers/private_id` (`isPublic: false`) by a non-owner user.
11. **Cross-User Scraping Query**: `LIST /bentchers` without `ownerId == auth.uid`, or `LIST /community_melodies` without `isPublic == true`.
12. **Unauthorized Community Melody Deletion / Mutation**: `DELETE` or `UPDATE` on another user's `/community_melodies/{melodyId}`.
