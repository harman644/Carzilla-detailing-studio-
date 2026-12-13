# Carzilla Detailing Studio — Firestore Security Specification

## 1. Data Invariants
1. **Booking Integrity**: Every booking created by a visitor must start with `status == "pending"`, valid phone format, valid `YYYY-MM-DD` date, and server-verified `createdAt == request.time` and `updatedAt == request.time`.
2. **PII Isolation**: Customer mobile numbers and messages in `/bookings` and `/enquiries` are strictly restricted on `get` and `list` to verified Studio Admins (`isAdmin()`) or the authenticated booking owner (`userId == request.auth.uid` when signed in).
3. **Immutable Audit Timestamps**: `createdAt` and `userId` on bookings cannot be mutated after creation.
4. **Admin-Only Content Management**: `/gallery_items`, `/instagram_posts`, and `/studio_settings` are publicly readable for rendering the studio website, while all writes (`create`, `update`, `delete`) require verified Admin status (`isAdmin()`).
5. **Path Hardening**: All document IDs are validated via `isValidId()` (`^[a-zA-Z0-9_\\-]+$`, max 128 chars).

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Shadow Field Injection on Booking Create**: Sending `{ ...validBooking, isAdminApproved: true }` -> Blocked by `keys().hasOnly(...)`.
2. **Status Shortcutting on Booking Create**: Sending `{ ...validBooking, status: "confirmed" }` as a visitor -> Blocked by `incoming().status == 'pending'`.
3. **Spoofed Timestamp on Booking Create**: Sending `createdAt: "2020-01-01T00:00:00Z"` instead of server timestamp -> Blocked by `incoming().createdAt == request.time`.
4. **Oversized ID Poisoning**: Creating `/bookings/<200-char-id>` -> Blocked by `isValidId(bookingId)`.
5. **Unauthenticated PII Read (`list`)**: Reading `/bookings` or `/enquiries` without admin role -> Blocked by `isAdmin()`.
6. **Unverified Admin Email Spoof**: Request with `email == "harman9991911@gmail.com"` and `email_verified == false` -> Blocked by `request.auth.token.email_verified == true`.
7. **Privilege Escalation in `/admins`**: Non-admin attempting to write `/admins/{uid}` -> Blocked by `isAdmin()`.
8. **Gallery Tampering by Visitor**: Unauthenticated or non-admin user updating `/gallery_items/{id}` -> Blocked by `isAdmin()`.
9. **Settings Hijack by Visitor**: Visitor trying to overwrite `/studio_settings/public` `googleMapsUrl` -> Blocked by `isAdmin()`.
10. **Immutable Owner Tampering**: Attempting to change `userId` or `createdAt` during booking update -> Blocked by immutability check.
11. **Terminal Booking Mutation**: Non-admin attempting to edit a `completed` booking -> Blocked by `isAdmin()` update gate.
12. **Type Poisoning on Booking Fields**: Sending `mobileNumber: 123456` (number) or 2000-char `message` -> Blocked by `isValidBooking()`.
