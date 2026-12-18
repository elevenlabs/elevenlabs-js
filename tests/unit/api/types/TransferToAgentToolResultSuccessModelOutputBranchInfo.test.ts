import { describe, it, expect } from '@jest/globals';
import {
  transferToAgentToolResultSuccessModelOutputBranchInfo,
  transferToAgentToolResultSuccessModelOutputBranchInfoRequest,
  transferToAgentToolResultSuccessModelOutputBranchInfoResponse,
} from '../../../../src/api/types/TransferToAgentToolResultSuccessModelOutputBranchInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TransferToAgentToolResultSuccessModelOutputBranchInfo', () => {
  it('accepts branch: TransferBranchInfoConfigured', () => {
    const value = { branchReason: 'configured', branchId: 'test-value' } as never;
    expect(() =>
      transferToAgentToolResultSuccessModelOutputBranchInfoResponse.parseOrThrow(
        transferToAgentToolResultSuccessModelOutputBranchInfoRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferBranchInfoTrafficSplit', () => {
    const value = {
      branchReason: 'traffic_split',
      branchId: 'test-value',
      trafficPercentage: 1,
    } as never;
    expect(() =>
      transferToAgentToolResultSuccessModelOutputBranchInfoResponse.parseOrThrow(
        transferToAgentToolResultSuccessModelOutputBranchInfoRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TransferBranchInfoDefaultingToMain', () => {
    const value = { branchReason: 'defaulting_to_main', branchId: 'test-value' } as never;
    expect(() =>
      transferToAgentToolResultSuccessModelOutputBranchInfoResponse.parseOrThrow(
        transferToAgentToolResultSuccessModelOutputBranchInfoRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
