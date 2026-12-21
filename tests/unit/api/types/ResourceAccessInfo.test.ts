import { describe, it, expect } from '@jest/globals';
import {
  resourceAccessInfo,
  resourceAccessInfoRequest,
  resourceAccessInfoResponse,
} from '../../../../src/api/types/ResourceAccessInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResourceAccessInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      isCreator: true,
      creatorName: 'test-value',
      creatorEmail: 'test-value',
      role: 'admin',
      anonymousAccessLevelOverride: 'admin',
      accessSource: 'creator',
    } as never;
    const wire = resourceAccessInfoRequest.jsonOrThrow(value);
    const roundTripped = resourceAccessInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit anonymousAccessLevelOverride', () => {
    const value = {
      isCreator: true,
      creatorName: 'test-value',
      creatorEmail: 'test-value',
      role: 'admin',
      accessSource: 'creator',
    } as never;
    const wire = resourceAccessInfoRequest.jsonOrThrow(value);
    const roundTripped = resourceAccessInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessSource', () => {
    const value = {
      isCreator: true,
      creatorName: 'test-value',
      creatorEmail: 'test-value',
      role: 'admin',
      anonymousAccessLevelOverride: 'admin',
    } as never;
    const wire = resourceAccessInfoRequest.jsonOrThrow(value);
    const roundTripped = resourceAccessInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string creatorName', () => {
    const value = {
      isCreator: true,
      creatorName: 42,
      creatorEmail: 'test-value',
      role: 'admin',
      anonymousAccessLevelOverride: 'admin',
      accessSource: 'creator',
    } as unknown;
    expect(() => resourceAccessInfoRequest.jsonOrThrow(value)).toThrow();
  });
});
