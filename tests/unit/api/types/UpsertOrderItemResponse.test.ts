import { describe, it, expect } from '@jest/globals';
import {
  upsertOrderItemResponse,
  upsertOrderItemResponseRequest,
  upsertOrderItemResponseResponse,
} from '../../../../src/api/types/UpsertOrderItemResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpsertOrderItemResponse', () => {
  it('round-trips fully populated', () => {
    const value = { itemId: 'test-value', quote: { amountUsd: 1 } } as never;
    const wire = upsertOrderItemResponseRequest.jsonOrThrow(value);
    const roundTripped = upsertOrderItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit quote', () => {
    const value = { itemId: 'test-value' } as never;
    const wire = upsertOrderItemResponseRequest.jsonOrThrow(value);
    const roundTripped = upsertOrderItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string itemId', () => {
    const value = { itemId: 42, quote: { amountUsd: 1 } } as unknown;
    expect(() => upsertOrderItemResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
