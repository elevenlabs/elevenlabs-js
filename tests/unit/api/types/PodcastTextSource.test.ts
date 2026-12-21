import { describe, it, expect } from '@jest/globals';
import {
  podcastTextSource,
  podcastTextSourceRequest,
  podcastTextSourceResponse,
} from '../../../../src/api/types/PodcastTextSource';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PodcastTextSource', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'text', text: 'test-value' } as never;
    const wire = podcastTextSourceRequest.jsonOrThrow(value);
    const roundTripped = podcastTextSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { type: 'text', text: 42 } as unknown;
    expect(() => podcastTextSourceRequest.jsonOrThrow(value)).toThrow();
  });
});
