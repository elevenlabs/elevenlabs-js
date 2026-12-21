import { describe, it, expect } from '@jest/globals';
import {
  transferBranchInfoConfigured,
  transferBranchInfoConfiguredRequest,
  transferBranchInfoConfiguredResponse,
} from '../../../../src/api/types/TransferBranchInfoConfigured';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferBranchInfoConfigured', () => {
  it('round-trips fully populated', () => {
    const value = { branchId: 'test-value' } as never;
    const wire = transferBranchInfoConfiguredRequest.jsonOrThrow(value);
    const roundTripped = transferBranchInfoConfiguredResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string branchId', () => {
    const value = { branchId: 42 } as unknown;
    expect(() => transferBranchInfoConfiguredRequest.jsonOrThrow(value)).toThrow();
  });
});
