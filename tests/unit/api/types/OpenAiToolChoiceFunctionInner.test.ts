import { describe, it, expect } from '@jest/globals';
import {
  openAiToolChoiceFunctionInner,
  openAiToolChoiceFunctionInnerRequest,
  openAiToolChoiceFunctionInnerResponse,
} from '../../../../src/api/types/OpenAiToolChoiceFunctionInner';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiToolChoiceFunctionInner', () => {
  it('round-trips fully populated', () => {
    const value = { name: 'test-value' } as never;
    const wire = openAiToolChoiceFunctionInnerRequest.jsonOrThrow(value);
    const roundTripped = openAiToolChoiceFunctionInnerResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { name: 42 } as unknown;
    expect(() => openAiToolChoiceFunctionInnerRequest.jsonOrThrow(value)).toThrow();
  });
});
