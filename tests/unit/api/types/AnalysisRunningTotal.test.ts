import { describe, it, expect } from '@jest/globals';
import {
  analysisRunningTotal,
  analysisRunningTotalRequest,
  analysisRunningTotalResponse,
} from '../../../../src/api/types/AnalysisRunningTotal';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnalysisRunningTotal', () => {
  it('round-trips fully populated', () => {
    const value = {
      price: 1,
      charge: 1,
      runs: 1,
      pricePerFeature: { key: 1 },
      chargePerFeature: { key: 1 },
    } as never;
    const wire = analysisRunningTotalRequest.jsonOrThrow(value);
    const roundTripped = analysisRunningTotalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit price', () => {
    const value = {
      charge: 1,
      runs: 1,
      pricePerFeature: { key: 1 },
      chargePerFeature: { key: 1 },
    } as never;
    const wire = analysisRunningTotalRequest.jsonOrThrow(value);
    const roundTripped = analysisRunningTotalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit charge', () => {
    const value = {
      price: 1,
      runs: 1,
      pricePerFeature: { key: 1 },
      chargePerFeature: { key: 1 },
    } as never;
    const wire = analysisRunningTotalRequest.jsonOrThrow(value);
    const roundTripped = analysisRunningTotalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit runs', () => {
    const value = {
      price: 1,
      charge: 1,
      pricePerFeature: { key: 1 },
      chargePerFeature: { key: 1 },
    } as never;
    const wire = analysisRunningTotalRequest.jsonOrThrow(value);
    const roundTripped = analysisRunningTotalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pricePerFeature', () => {
    const value = { price: 1, charge: 1, runs: 1, chargePerFeature: { key: 1 } } as never;
    const wire = analysisRunningTotalRequest.jsonOrThrow(value);
    const roundTripped = analysisRunningTotalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chargePerFeature', () => {
    const value = { price: 1, charge: 1, runs: 1, pricePerFeature: { key: 1 } } as never;
    const wire = analysisRunningTotalRequest.jsonOrThrow(value);
    const roundTripped = analysisRunningTotalResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
