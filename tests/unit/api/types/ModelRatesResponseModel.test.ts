import { describe, it, expect } from '@jest/globals';
import {
  modelRatesResponseModel,
  modelRatesResponseModelRequest,
  modelRatesResponseModelResponse,
} from '../../../../src/api/types/ModelRatesResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ModelRatesResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { characterCostMultiplier: 1, costDiscountMultiplier: 1 } as never;
    const wire = modelRatesResponseModelRequest.jsonOrThrow(value);
    const roundTripped = modelRatesResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit costDiscountMultiplier', () => {
    const value = { characterCostMultiplier: 1 } as never;
    const wire = modelRatesResponseModelRequest.jsonOrThrow(value);
    const roundTripped = modelRatesResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric characterCostMultiplier', () => {
    const value = { characterCostMultiplier: 'not-a-number', costDiscountMultiplier: 1 } as unknown;
    expect(() => modelRatesResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
