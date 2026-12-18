import { describe, it, expect } from '@jest/globals';
import {
  transferBranchInfoTrafficSplit,
  transferBranchInfoTrafficSplitRequest,
  transferBranchInfoTrafficSplitResponse,
} from '../../../../src/api/types/TransferBranchInfoTrafficSplit';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferBranchInfoTrafficSplit', () => {
  it('round-trips fully populated', () => {
    const value = { branchId: 'test-value', trafficPercentage: 1 } as never;
    const wire = transferBranchInfoTrafficSplitRequest.jsonOrThrow(value);
    const roundTripped = transferBranchInfoTrafficSplitResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string branchId', () => {
    const value = { branchId: 42, trafficPercentage: 1 } as unknown;
    expect(() => transferBranchInfoTrafficSplitRequest.jsonOrThrow(value)).toThrow();
  });
});
