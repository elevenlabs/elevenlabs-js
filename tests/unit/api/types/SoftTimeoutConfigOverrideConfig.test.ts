import { describe, it, expect } from '@jest/globals';
import {
  softTimeoutConfigOverrideConfig,
  softTimeoutConfigOverrideConfigRequest,
  softTimeoutConfigOverrideConfigResponse,
} from '../../../../src/api/types/SoftTimeoutConfigOverrideConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SoftTimeoutConfigOverrideConfig', () => {
  it('round-trips fully populated', () => {
    const value = { message: true, additionalSoftTimeoutMessages: true } as never;
    const wire = softTimeoutConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = { additionalSoftTimeoutMessages: true } as never;
    const wire = softTimeoutConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalSoftTimeoutMessages', () => {
    const value = { message: true } as never;
    const wire = softTimeoutConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
