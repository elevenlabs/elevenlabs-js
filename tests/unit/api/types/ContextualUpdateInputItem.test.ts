import { describe, it, expect } from '@jest/globals';
import {
  contextualUpdateInputItem,
  contextualUpdateInputItemRequest,
  contextualUpdateInputItemResponse,
} from '../../../../src/api/types/ContextualUpdateInputItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContextualUpdateInputItem', () => {
  it('round-trips fully populated', () => {
    const value = { text: 'test-value', contextId: 'test-value', placement: 'in_place' } as never;
    const wire = contextualUpdateInputItemRequest.jsonOrThrow(value);
    const roundTripped = contextualUpdateInputItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit placement', () => {
    const value = { text: 'test-value', contextId: 'test-value' } as never;
    const wire = contextualUpdateInputItemRequest.jsonOrThrow(value);
    const roundTripped = contextualUpdateInputItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { text: 42, contextId: 'test-value', placement: 'in_place' } as unknown;
    expect(() => contextualUpdateInputItemRequest.jsonOrThrow(value)).toThrow();
  });
});
