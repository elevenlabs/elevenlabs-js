import { describe, it, expect } from '@jest/globals';
import {
  inlineBase64Reference,
  inlineBase64ReferenceRequest,
  inlineBase64ReferenceResponse,
} from '../../../../src/api/types/InlineBase64Reference';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InlineBase64Reference', () => {
  it('round-trips fully populated', () => {
    const value = { contentBase64: 'test-value', mimeType: 'image/jpeg' } as never;
    const wire = inlineBase64ReferenceRequest.jsonOrThrow(value);
    const roundTripped = inlineBase64ReferenceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string contentBase64', () => {
    const value = { contentBase64: 42, mimeType: 'image/jpeg' } as unknown;
    expect(() => inlineBase64ReferenceRequest.jsonOrThrow(value)).toThrow();
  });
});
