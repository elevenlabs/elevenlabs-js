import { describe, it, expect } from '@jest/globals';
import {
  llmDeprecationInfoModel,
  llmDeprecationInfoModelRequest,
  llmDeprecationInfoModelResponse,
} from '../../../../src/api/types/LlmDeprecationInfoModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmDeprecationInfoModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInWarningPeriod: true,
      isInFallbackPeriod: true,
      fallbackPercentage: 1,
      providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
      replacementModel: 'gpt-4o-mini',
      deprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isInWarningPeriod', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInFallbackPeriod: true,
      fallbackPercentage: 1,
      providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
      replacementModel: 'gpt-4o-mini',
      deprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isInFallbackPeriod', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInWarningPeriod: true,
      fallbackPercentage: 1,
      providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
      replacementModel: 'gpt-4o-mini',
      deprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fallbackPercentage', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInWarningPeriod: true,
      isInFallbackPeriod: true,
      providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
      replacementModel: 'gpt-4o-mini',
      deprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit providerDeprecationDate', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInWarningPeriod: true,
      isInFallbackPeriod: true,
      fallbackPercentage: 1,
      replacementModel: 'gpt-4o-mini',
      deprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit replacementModel', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInWarningPeriod: true,
      isInFallbackPeriod: true,
      fallbackPercentage: 1,
      providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
      deprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deprecationConfig', () => {
    const value = {
      llm: 'gpt-4o-mini',
      isDeprecated: true,
      isInWarningPeriod: true,
      isInFallbackPeriod: true,
      fallbackPercentage: 1,
      providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
      replacementModel: 'gpt-4o-mini',
    } as never;
    const wire = llmDeprecationInfoModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationInfoModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
