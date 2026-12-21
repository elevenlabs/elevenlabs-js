import { describe, it, expect } from '@jest/globals';
import {
  suggestedAudioTag,
  suggestedAudioTagRequest,
  suggestedAudioTagResponse,
} from '../../../../src/api/types/SuggestedAudioTag';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SuggestedAudioTag', () => {
  it('round-trips fully populated', () => {
    const value = { tag: 'test-value', description: 'test-value' } as never;
    const wire = suggestedAudioTagRequest.jsonOrThrow(value);
    const roundTripped = suggestedAudioTagResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = { tag: 'test-value' } as never;
    const wire = suggestedAudioTagRequest.jsonOrThrow(value);
    const roundTripped = suggestedAudioTagResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string tag', () => {
    const value = { tag: 42, description: 'test-value' } as unknown;
    expect(() => suggestedAudioTagRequest.jsonOrThrow(value)).toThrow();
  });
});
