import { describe, it, expect } from '@jest/globals';
import {
  llmListResponseModel,
  llmListResponseModelRequest,
  llmListResponseModelResponse,
} from '../../../../src/api/types/LlmListResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmListResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      llms: [
        {
          llm: 'gpt-4o-mini',
          isCheckpoint: true,
          maxTokensLimit: 1,
          maxContextLimit: 1,
          supportsImageInput: true,
          supportsDocumentInput: true,
          supportsParallelToolCalls: true,
          availableReasoningEfforts: ['none'],
          availableServiceTiers: ['standard'],
          deprecationInfo: {
            llm: 'gpt-4o-mini',
            isDeprecated: true,
            isInWarningPeriod: true,
            isInFallbackPeriod: true,
            fallbackPercentage: 1,
            providerDeprecationDate: new Date('2024-01-01T00:00:00.000Z'),
          },
          regionalProcessingSurcharge: { multiplier: 1 },
        },
      ],
      defaultDeprecationConfig: {
        warningStartDays: 1,
        fallbackStartDays: 1,
        fallbackCompleteDays: 1,
        fallbackStartPercentage: 1,
        fallbackCompletePercentage: 1,
      },
    } as never;
    const wire = llmListResponseModelRequest.jsonOrThrow(value);
    const roundTripped = llmListResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
