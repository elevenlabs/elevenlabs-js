import { describe, it, expect } from '@jest/globals';
import {
  keytermsUpdateRejected,
  keytermsUpdateRejectedRequest,
  keytermsUpdateRejectedResponse,
} from '../../../../src/api/types/KeytermsUpdateRejected';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KeytermsUpdateRejected', () => {
  it('round-trips fully populated', () => {
    const value = {
      messageType: 'keyterms_update_rejected',
      channelIndex: 1,
      reason: 'too_many_terms',
      detail: 'test-value',
    } as never;
    const wire = keytermsUpdateRejectedRequest.jsonOrThrow(value);
    const roundTripped = keytermsUpdateRejectedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messageType', () => {
    const value = { channelIndex: 1, reason: 'too_many_terms', detail: 'test-value' } as never;
    const wire = keytermsUpdateRejectedRequest.jsonOrThrow(value);
    const roundTripped = keytermsUpdateRejectedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit channelIndex', () => {
    const value = {
      messageType: 'keyterms_update_rejected',
      reason: 'too_many_terms',
      detail: 'test-value',
    } as never;
    const wire = keytermsUpdateRejectedRequest.jsonOrThrow(value);
    const roundTripped = keytermsUpdateRejectedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string detail', () => {
    const value = {
      messageType: 'keyterms_update_rejected',
      channelIndex: 1,
      reason: 'too_many_terms',
      detail: 42,
    } as unknown;
    expect(() => keytermsUpdateRejectedRequest.jsonOrThrow(value)).toThrow();
  });
});
