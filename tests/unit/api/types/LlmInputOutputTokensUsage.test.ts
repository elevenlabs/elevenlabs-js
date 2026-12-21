import { describe, it, expect } from '@jest/globals';
import {
  llmInputOutputTokensUsage,
  llmInputOutputTokensUsageRequest,
  llmInputOutputTokensUsageResponse,
} from '../../../../src/api/types/LlmInputOutputTokensUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmInputOutputTokensUsage', () => {
  it('round-trips fully populated', () => {
    const value = {
      input: { tokens: 1, price: 1 },
      inputCacheRead: { tokens: 1, price: 1 },
      inputCacheWrite: { tokens: 1, price: 1 },
      outputTotal: { tokens: 1, price: 1 },
      outputTotalReasoningPortion: { tokens: 1, price: 1 },
    } as never;
    const wire = llmInputOutputTokensUsageRequest.jsonOrThrow(value);
    const roundTripped = llmInputOutputTokensUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit input', () => {
    const value = {
      inputCacheRead: { tokens: 1, price: 1 },
      inputCacheWrite: { tokens: 1, price: 1 },
      outputTotal: { tokens: 1, price: 1 },
      outputTotalReasoningPortion: { tokens: 1, price: 1 },
    } as never;
    const wire = llmInputOutputTokensUsageRequest.jsonOrThrow(value);
    const roundTripped = llmInputOutputTokensUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputCacheRead', () => {
    const value = {
      input: { tokens: 1, price: 1 },
      inputCacheWrite: { tokens: 1, price: 1 },
      outputTotal: { tokens: 1, price: 1 },
      outputTotalReasoningPortion: { tokens: 1, price: 1 },
    } as never;
    const wire = llmInputOutputTokensUsageRequest.jsonOrThrow(value);
    const roundTripped = llmInputOutputTokensUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputCacheWrite', () => {
    const value = {
      input: { tokens: 1, price: 1 },
      inputCacheRead: { tokens: 1, price: 1 },
      outputTotal: { tokens: 1, price: 1 },
      outputTotalReasoningPortion: { tokens: 1, price: 1 },
    } as never;
    const wire = llmInputOutputTokensUsageRequest.jsonOrThrow(value);
    const roundTripped = llmInputOutputTokensUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputTotal', () => {
    const value = {
      input: { tokens: 1, price: 1 },
      inputCacheRead: { tokens: 1, price: 1 },
      inputCacheWrite: { tokens: 1, price: 1 },
      outputTotalReasoningPortion: { tokens: 1, price: 1 },
    } as never;
    const wire = llmInputOutputTokensUsageRequest.jsonOrThrow(value);
    const roundTripped = llmInputOutputTokensUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputTotalReasoningPortion', () => {
    const value = {
      input: { tokens: 1, price: 1 },
      inputCacheRead: { tokens: 1, price: 1 },
      inputCacheWrite: { tokens: 1, price: 1 },
      outputTotal: { tokens: 1, price: 1 },
    } as never;
    const wire = llmInputOutputTokensUsageRequest.jsonOrThrow(value);
    const roundTripped = llmInputOutputTokensUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
