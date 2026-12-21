import { describe, it, expect } from '@jest/globals';
import {
  analysisCharging,
  analysisChargingRequest,
  analysisChargingResponse,
} from '../../../../src/api/types/AnalysisCharging';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnalysisCharging', () => {
  it('round-trips fully populated', () => {
    const value = {
      total: {
        price: 1,
        charge: 1,
        runs: 1,
        pricePerFeature: { key: 1 },
        chargePerFeature: { key: 1 },
      },
      lastRun: { price: 1, charge: 1, pricePerFeature: { key: 1 }, chargePerFeature: { key: 1 } },
    } as never;
    const wire = analysisChargingRequest.jsonOrThrow(value);
    const roundTripped = analysisChargingResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
