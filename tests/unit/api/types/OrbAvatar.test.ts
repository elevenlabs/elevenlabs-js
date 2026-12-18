import { describe, it, expect } from '@jest/globals';
import {
  orbAvatar,
  orbAvatarRequest,
  orbAvatarResponse,
} from '../../../../src/api/types/OrbAvatar';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrbAvatar', () => {
  it('round-trips fully populated', () => {
    const value = { color1: 'test-value', color2: 'test-value' } as never;
    const wire = orbAvatarRequest.jsonOrThrow(value);
    const roundTripped = orbAvatarResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit color1', () => {
    const value = { color2: 'test-value' } as never;
    const wire = orbAvatarRequest.jsonOrThrow(value);
    const roundTripped = orbAvatarResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit color2', () => {
    const value = { color1: 'test-value' } as never;
    const wire = orbAvatarRequest.jsonOrThrow(value);
    const roundTripped = orbAvatarResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
