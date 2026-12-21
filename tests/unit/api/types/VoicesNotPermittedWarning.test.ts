import { describe, it, expect } from '@jest/globals';
import {
  voicesNotPermittedWarning,
  voicesNotPermittedWarningRequest,
  voicesNotPermittedWarningResponse,
} from '../../../../src/api/types/VoicesNotPermittedWarning';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoicesNotPermittedWarning', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'voices_not_permitted',
      speakerIds: ['test-value'],
      message: 'test-value',
    } as never;
    const wire = voicesNotPermittedWarningRequest.jsonOrThrow(value);
    const roundTripped = voicesNotPermittedWarningResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string message', () => {
    const value = {
      type: 'voices_not_permitted',
      speakerIds: ['test-value'],
      message: 42,
    } as unknown;
    expect(() => voicesNotPermittedWarningRequest.jsonOrThrow(value)).toThrow();
  });
});
