import { describe, it, expect } from '@jest/globals';
import {
  receptionPronunciationRulesResponse,
  receptionPronunciationRulesResponseRequest,
  receptionPronunciationRulesResponseResponse,
} from '../../../../src/api/types/ReceptionPronunciationRulesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionPronunciationRulesResponse', () => {
  it('round-trips fully populated', () => {
    const value = { rules: [{ word: 'test-value', pronunciation: 'test-value' }] } as never;
    const wire = receptionPronunciationRulesResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionPronunciationRulesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rules', () => {
    const value = {} as never;
    const wire = receptionPronunciationRulesResponseRequest.jsonOrThrow(value);
    const roundTripped = receptionPronunciationRulesResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
