import { describe, it, expect } from '@jest/globals';
import {
  guardrailTriggered,
  guardrailTriggeredRequest,
  guardrailTriggeredResponse,
} from '../../../../src/api/types/GuardrailTriggered';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GuardrailTriggered', () => {
  it('round-trips fully populated', () => {
    const value = {
      guardrailTriggeredEvent: { guardrailName: 'test-value' },
      type: 'guardrail_triggered',
    } as never;
    const wire = guardrailTriggeredRequest.jsonOrThrow(value);
    const roundTripped = guardrailTriggeredResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { guardrailTriggeredEvent: { guardrailName: 'test-value' } } as never;
    const wire = guardrailTriggeredRequest.jsonOrThrow(value);
    const roundTripped = guardrailTriggeredResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
