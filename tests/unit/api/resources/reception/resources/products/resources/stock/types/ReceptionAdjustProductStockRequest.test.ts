import { describe, it, expect } from '@jest/globals';
import {
  receptionAdjustProductStockRequest,
  receptionAdjustProductStockRequestRequest,
  receptionAdjustProductStockRequestResponse,
} from '../../../../../../../../../../src/api/resources/reception/resources/products/resources/stock/types/ReceptionAdjustProductStockRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionAdjustProductStockRequest', () => {
  it('round-trips fully populated', () => {
    const value = { locationId: 'test-value', delta: 1 } as never;
    const wire = receptionAdjustProductStockRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionAdjustProductStockRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string locationId', () => {
    const value = { locationId: 42, delta: 1 } as unknown;
    expect(() => receptionAdjustProductStockRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
