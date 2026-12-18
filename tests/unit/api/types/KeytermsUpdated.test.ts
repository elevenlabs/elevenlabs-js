import { describe, it, expect } from '@jest/globals';
import {
  keytermsUpdated,
  keytermsUpdatedRequest,
  keytermsUpdatedResponse,
} from '../../../../src/api/types/KeytermsUpdated';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KeytermsUpdated', () => {
  it('round-trips fully populated', () => {
    const value = { messageType: 'keyterms_updated', channelIndex: 1, keytermCount: 1 } as never;
    const wire = keytermsUpdatedRequest.jsonOrThrow(value);
    const roundTripped = keytermsUpdatedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, keytermCount: 1 } as never;
    const wire = keytermsUpdatedRequest.jsonOrThrow(value);
    const roundTripped = keytermsUpdatedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = { messageType: 'keyterms_updated', keytermCount: 1 } as never;
    const wire = keytermsUpdatedRequest.jsonOrThrow(value);
    const roundTripped = keytermsUpdatedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric keytermCount', () => {
    const value = {
      messageType: 'keyterms_updated',
      channelIndex: 1,
      keytermCount: 'not-a-number',
    } as unknown;
    expect(() => keytermsUpdatedRequest.jsonOrThrow(value)).toThrow();
  });
});
