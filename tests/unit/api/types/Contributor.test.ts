import { describe, it, expect } from '@jest/globals';
import {
  contributor,
  contributorRequest,
  contributorResponse,
} from '../../../../src/api/types/Contributor';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Contributor', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      role: 'test-value',
      bio: 'test-value',
      profileId: 'test-value',
    } as never;
    const wire = contributorRequest.jsonOrThrow(value);
    const roundTripped = contributorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit bio', () => {
    const value = { name: 'test-value', role: 'test-value', profileId: 'test-value' } as never;
    const wire = contributorRequest.jsonOrThrow(value);
    const roundTripped = contributorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit profileId', () => {
    const value = { name: 'test-value', role: 'test-value', bio: 'test-value' } as never;
    const wire = contributorRequest.jsonOrThrow(value);
    const roundTripped = contributorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      role: 'test-value',
      bio: 'test-value',
      profileId: 'test-value',
    } as unknown;
    expect(() => contributorRequest.jsonOrThrow(value)).toThrow();
  });
});
