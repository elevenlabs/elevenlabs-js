// Fern's own "zurg" schema runtime (ported 1:1, see ./zurg-runtime/) — one Schema<Raw, Parsed>
// per model, real validation with real type-checking cost, matching Fern exactly. Replaces the
// prior fromZod-over-two-zod-schemas facade: nothing wraps a zod schema anymore, so there is no
// zod dependency left in a serde-on fernMode SDK.
export * from './schemas/index';
