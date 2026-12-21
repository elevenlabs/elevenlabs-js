import { describe, it, expect } from '@jest/globals';
import {
  llmUsageCalculatorLlmResponseModel,
  llmUsageCalculatorLlmResponseModelRequest,
  llmUsageCalculatorLlmResponseModelResponse,
} from '../../../../src/api/types/LlmUsageCalculatorLlmResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmUsageCalculatorLlmResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { llm: 'gpt-4o-mini', pricePerMinute: 1, pricePerMessage: 1 } as never;
    const wire = llmUsageCalculatorLlmResponseModelRequest.jsonOrThrow(value);
    const roundTripped = llmUsageCalculatorLlmResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric pricePerMinute', () => {
    const value = {
      llm: 'gpt-4o-mini',
      pricePerMinute: 'not-a-number',
      pricePerMessage: 1,
    } as unknown;
    expect(() => llmUsageCalculatorLlmResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
