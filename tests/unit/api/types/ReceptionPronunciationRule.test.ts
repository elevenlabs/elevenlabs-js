import { describe, it, expect } from '@jest/globals';
import {
  receptionPronunciationRule,
  receptionPronunciationRuleRequest,
  receptionPronunciationRuleResponse,
} from '../../../../src/api/types/ReceptionPronunciationRule';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionPronunciationRule', () => {
  it('round-trips fully populated', () => {
    const value = { word: 'test-value', pronunciation: 'test-value' } as never;
    const wire = receptionPronunciationRuleRequest.jsonOrThrow(value);
    const roundTripped = receptionPronunciationRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string word', () => {
    const value = { word: 42, pronunciation: 'test-value' } as unknown;
    expect(() => receptionPronunciationRuleRequest.jsonOrThrow(value)).toThrow();
  });
});
