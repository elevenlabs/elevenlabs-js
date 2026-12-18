import { describe, it, expect } from '@jest/globals';
import {
  behaviorOverride,
  behaviorOverrideRequest,
  behaviorOverrideResponse,
} from '../../../../src/api/types/BehaviorOverride';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BehaviorOverride', () => {
  it('round-trips fully populated', () => {
    const value = {
      verbosity: 'auto',
      outputFormat: 'mp3_22050_32',
      interactionBudget: 'realtime',
    } as never;
    const wire = behaviorOverrideRequest.jsonOrThrow(value);
    const roundTripped = behaviorOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verbosity', () => {
    const value = { outputFormat: 'mp3_22050_32', interactionBudget: 'realtime' } as never;
    const wire = behaviorOverrideRequest.jsonOrThrow(value);
    const roundTripped = behaviorOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputFormat', () => {
    const value = { verbosity: 'auto', interactionBudget: 'realtime' } as never;
    const wire = behaviorOverrideRequest.jsonOrThrow(value);
    const roundTripped = behaviorOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interactionBudget', () => {
    const value = { verbosity: 'auto', outputFormat: 'mp3_22050_32' } as never;
    const wire = behaviorOverrideRequest.jsonOrThrow(value);
    const roundTripped = behaviorOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
