import { describe, it, expect } from '@jest/globals';
import {
  triggeredGuardrailCommonModelGuardrailDetails,
  triggeredGuardrailCommonModelGuardrailDetailsRequest,
  triggeredGuardrailCommonModelGuardrailDetailsResponse,
} from '../../../../src/api/types/TriggeredGuardrailCommonModelGuardrailDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TriggeredGuardrailCommonModelGuardrailDetails', () => {
  it('accepts branch: GuardrailLlmVerdict', () => {
    const value = { rationale: 'test-value', type: 'llm' } as never;
    expect(() =>
      triggeredGuardrailCommonModelGuardrailDetailsResponse.parseOrThrow(
        triggeredGuardrailCommonModelGuardrailDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GuardrailClassifierVerdict', () => {
    const value = { score: 1, threshold: 1, type: 'classifier' } as never;
    expect(() =>
      triggeredGuardrailCommonModelGuardrailDetailsResponse.parseOrThrow(
        triggeredGuardrailCommonModelGuardrailDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GuardrailUnknownVerdict', () => {
    const value = { type: 'unknown' } as never;
    expect(() =>
      triggeredGuardrailCommonModelGuardrailDetailsResponse.parseOrThrow(
        triggeredGuardrailCommonModelGuardrailDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
