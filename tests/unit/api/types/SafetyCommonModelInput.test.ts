import { describe, it, expect } from '@jest/globals';
import {
  safetyCommonModelInput,
  safetyCommonModelInputRequest,
  safetyCommonModelInputResponse,
} from '../../../../src/api/types/SafetyCommonModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SafetyCommonModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      ivc: {
        isUnsafe: true,
        llmReason: 'test-value',
        safetyPromptVersion: 1,
        matchedRuleId: ['sexual_minors'],
      },
      nonIvc: {
        isUnsafe: true,
        llmReason: 'test-value',
        safetyPromptVersion: 1,
        matchedRuleId: ['sexual_minors'],
      },
    } as never;
    const wire = safetyCommonModelInputRequest.jsonOrThrow(value);
    const roundTripped = safetyCommonModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ivc', () => {
    const value = {
      nonIvc: {
        isUnsafe: true,
        llmReason: 'test-value',
        safetyPromptVersion: 1,
        matchedRuleId: ['sexual_minors'],
      },
    } as never;
    const wire = safetyCommonModelInputRequest.jsonOrThrow(value);
    const roundTripped = safetyCommonModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nonIvc', () => {
    const value = {
      ivc: {
        isUnsafe: true,
        llmReason: 'test-value',
        safetyPromptVersion: 1,
        matchedRuleId: ['sexual_minors'],
      },
    } as never;
    const wire = safetyCommonModelInputRequest.jsonOrThrow(value);
    const roundTripped = safetyCommonModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
