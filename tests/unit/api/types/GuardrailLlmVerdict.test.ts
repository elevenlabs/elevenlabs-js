import { describe, it, expect } from '@jest/globals';
import {
  guardrailLlmVerdict,
  guardrailLlmVerdictRequest,
  guardrailLlmVerdictResponse,
} from '../../../../src/api/types/GuardrailLlmVerdict';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GuardrailLlmVerdict', () => {
  it('round-trips fully populated', () => {
    const value = { rationale: 'test-value' } as never;
    const wire = guardrailLlmVerdictRequest.jsonOrThrow(value);
    const roundTripped = guardrailLlmVerdictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string rationale', () => {
    const value = { rationale: 42 } as unknown;
    expect(() => guardrailLlmVerdictRequest.jsonOrThrow(value)).toThrow();
  });
});
