# Security Specification for Drug Interaction App

## Data Invariants
1. Drugs must have a unique ID and a name.
2. Interaction rules must have levels (CI, ASOC, PE, etc.).
3. Public users can ONLY read `drugs` and `rules`. They cannot write.
4. Admins (verified by UID in an `admins` collection) can manage data.

## The "Dirty Dozen" Payloads (Denial Tests)
1. Unauthenticated write to `drugs/any_id`
2. Unauthenticated write to `rules/any_id`
3. Authenticated (but non-admin) write to `drugs`
4. Payload with missing required fields in `drugs`
5. Payload with extra "Ghost Fields" (e.g., `isVerified: true`) in `drugs`
6. Overwriting a drug with a different `id` than its path
7. Maliciously long string in drug `name` (resource poisoning)
8. Setting `cypName` to a non-string value
9. Listing `drugs` without being authenticated (if we decide to lock down)
10. Anonymous user trying to delete a drug
11. Spoofing admin status (trying to self-assign admin)
12. Injecting malicious document IDs (e.g. `../../system/root`)

## Success Payloads
1. Authenticated Admin creates a valid drug.
2. Anyone can read the `drugs` list.
