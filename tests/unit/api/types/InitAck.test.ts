import { describe, it, expect } from '@jest/globals';
import { initAck, initAckRequest, initAckResponse } from '../../../../src/api/types/InitAck';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InitAck', () => {
  it('round-trips fully populated', () => {
    const value = {
      authScheme: 'ml-dsa-44',
      sdkName: 'test-value',
      sdkVersion: 'test-value',
    } as never;
    const wire = initAckRequest.jsonOrThrow(value);
    const roundTripped = initAckResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sdkName', () => {
    const value = { authScheme: 'ml-dsa-44', sdkVersion: 'test-value' } as never;
    const wire = initAckRequest.jsonOrThrow(value);
    const roundTripped = initAckResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sdkVersion', () => {
    const value = { authScheme: 'ml-dsa-44', sdkName: 'test-value' } as never;
    const wire = initAckRequest.jsonOrThrow(value);
    const roundTripped = initAckResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
