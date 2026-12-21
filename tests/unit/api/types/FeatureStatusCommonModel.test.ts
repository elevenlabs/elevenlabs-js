import { describe, it, expect } from '@jest/globals';
import {
  featureStatusCommonModel,
  featureStatusCommonModelRequest,
  featureStatusCommonModelResponse,
} from '../../../../src/api/types/FeatureStatusCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FeatureStatusCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = { enabled: true, used: true } as never;
    const wire = featureStatusCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featureStatusCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = { used: true } as never;
    const wire = featureStatusCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featureStatusCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit used', () => {
    const value = { enabled: true } as never;
    const wire = featureStatusCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featureStatusCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
