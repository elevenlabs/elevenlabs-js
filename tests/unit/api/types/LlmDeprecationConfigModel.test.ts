import { describe, it, expect } from '@jest/globals';
import {
  llmDeprecationConfigModel,
  llmDeprecationConfigModelRequest,
  llmDeprecationConfigModelResponse,
} from '../../../../src/api/types/LlmDeprecationConfigModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LlmDeprecationConfigModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      warningStartDays: 1,
      fallbackStartDays: 1,
      fallbackCompleteDays: 1,
      fallbackStartPercentage: 1,
      fallbackCompletePercentage: 1,
    } as never;
    const wire = llmDeprecationConfigModelRequest.jsonOrThrow(value);
    const roundTripped = llmDeprecationConfigModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric warningStartDays', () => {
    const value = {
      warningStartDays: 'not-a-number',
      fallbackStartDays: 1,
      fallbackCompleteDays: 1,
      fallbackStartPercentage: 1,
      fallbackCompletePercentage: 1,
    } as unknown;
    expect(() => llmDeprecationConfigModelRequest.jsonOrThrow(value)).toThrow();
  });
});
