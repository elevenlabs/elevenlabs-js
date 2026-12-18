import { describe, it, expect } from '@jest/globals';
import {
  inlineVideoReference,
  inlineVideoReferenceRequest,
  inlineVideoReferenceResponse,
} from '../../../../src/api/types/InlineVideoReference';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InlineVideoReference', () => {
  it('round-trips fully populated', () => {
    const value = { contentBase64: 'test-value', mimeType: 'video/mp4' } as never;
    const wire = inlineVideoReferenceRequest.jsonOrThrow(value);
    const roundTripped = inlineVideoReferenceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string contentBase64', () => {
    const value = { contentBase64: 42, mimeType: 'video/mp4' } as unknown;
    expect(() => inlineVideoReferenceRequest.jsonOrThrow(value)).toThrow();
  });
});
