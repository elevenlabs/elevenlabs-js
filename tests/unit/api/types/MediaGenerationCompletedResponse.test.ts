import { describe, it, expect } from '@jest/globals';
import {
  mediaGenerationCompletedResponse,
  mediaGenerationCompletedResponseRequest,
  mediaGenerationCompletedResponseResponse,
} from '../../../../src/api/types/MediaGenerationCompletedResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MediaGenerationCompletedResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
    } as never;
    const wire = mediaGenerationCompletedResponseRequest.jsonOrThrow(value);
    const roundTripped = mediaGenerationCompletedResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = { id: 42, contentUrl: 'test-value', contentMimeType: 'test-value' } as unknown;
    expect(() => mediaGenerationCompletedResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
