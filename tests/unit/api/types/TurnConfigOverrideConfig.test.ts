import { describe, it, expect } from '@jest/globals';
import {
  turnConfigOverrideConfig,
  turnConfigOverrideConfigRequest,
  turnConfigOverrideConfigResponse,
} from '../../../../src/api/types/TurnConfigOverrideConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TurnConfigOverrideConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
      noisyEnvironmentMessage: true,
    } as never;
    const wire = turnConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit softTimeoutConfig', () => {
    const value = { noisyEnvironmentMessage: true } as never;
    const wire = turnConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noisyEnvironmentMessage', () => {
    const value = {
      softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
    } as never;
    const wire = turnConfigOverrideConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigOverrideConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
