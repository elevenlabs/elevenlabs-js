import { describe, it, expect } from '@jest/globals';
import {
  llmUsageCalculatorPublicRequestModel,
  llmUsageCalculatorPublicRequestModelRequest,
  llmUsageCalculatorPublicRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/llmUsage/types/LlmUsageCalculatorPublicRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmUsageCalculatorPublicRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      promptLength: 1,
      numberOfPages: 1,
      ragEnabled: true,
      serviceTier: 'standard',
    } as never;
    const wire = llmUsageCalculatorPublicRequestModelRequest.jsonOrThrow(value);
    const roundTripped = llmUsageCalculatorPublicRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit serviceTier', () => {
    const value = { promptLength: 1, numberOfPages: 1, ragEnabled: true } as never;
    const wire = llmUsageCalculatorPublicRequestModelRequest.jsonOrThrow(value);
    const roundTripped = llmUsageCalculatorPublicRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric promptLength', () => {
    const value = {
      promptLength: 'not-a-number',
      numberOfPages: 1,
      ragEnabled: true,
      serviceTier: 'standard',
    } as unknown;
    expect(() => llmUsageCalculatorPublicRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
