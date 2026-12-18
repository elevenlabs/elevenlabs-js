import { describe, it, expect } from '@jest/globals';
import {
  inlineAudioReference,
  inlineAudioReferenceRequest,
  inlineAudioReferenceResponse,
} from '../../../../src/api/types/InlineAudioReference';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InlineAudioReference', () => {
  it('round-trips fully populated', () => {
    const value = { contentBase64: 'test-value', mimeType: 'audio/mpeg' } as never;
    const wire = inlineAudioReferenceRequest.jsonOrThrow(value);
    const roundTripped = inlineAudioReferenceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string contentBase64', () => {
    const value = { contentBase64: 42, mimeType: 'audio/mpeg' } as unknown;
    expect(() => inlineAudioReferenceRequest.jsonOrThrow(value)).toThrow();
  });
});
