import { describe, it, expect } from '@jest/globals';
import {
  guardrailClassifierVerdict,
  guardrailClassifierVerdictRequest,
  guardrailClassifierVerdictResponse,
} from '../../../../src/api/types/GuardrailClassifierVerdict';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GuardrailClassifierVerdict', () => {
  it('round-trips fully populated', () => {
    const value = { score: 1, threshold: 1 } as never;
    const wire = guardrailClassifierVerdictRequest.jsonOrThrow(value);
    const roundTripped = guardrailClassifierVerdictResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric score', () => {
    const value = { score: 'not-a-number', threshold: 1 } as unknown;
    expect(() => guardrailClassifierVerdictRequest.jsonOrThrow(value)).toThrow();
  });
});
