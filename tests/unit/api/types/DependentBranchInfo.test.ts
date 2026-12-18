import { describe, it, expect } from '@jest/globals';
import {
  dependentBranchInfo,
  dependentBranchInfoRequest,
  dependentBranchInfoResponse,
} from '../../../../src/api/types/DependentBranchInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DependentBranchInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      agentName: 'test-value',
      branchId: 'test-value',
      branchName: 'test-value',
      isMain: true,
    } as never;
    const wire = dependentBranchInfoRequest.jsonOrThrow(value);
    const roundTripped = dependentBranchInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      agentName: 'test-value',
      branchId: 'test-value',
      branchName: 'test-value',
      isMain: true,
    } as unknown;
    expect(() => dependentBranchInfoRequest.jsonOrThrow(value)).toThrow();
  });
});
