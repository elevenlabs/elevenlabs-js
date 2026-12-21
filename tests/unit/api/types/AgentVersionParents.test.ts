import { describe, it, expect } from '@jest/globals';
import {
  agentVersionParents,
  agentVersionParentsRequest,
  agentVersionParentsResponse,
} from '../../../../src/api/types/AgentVersionParents';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentVersionParents', () => {
  it('round-trips fully populated', () => {
    const value = {
      inBranchParentId: 'test-value',
      outOfBranchParentId: 'test-value',
      mergedIntoBranchId: 'test-value',
      mergedFromBranchId: 'test-value',
      mergedFromVersionId: 'test-value',
      rebasedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inBranchParentId', () => {
    const value = {
      outOfBranchParentId: 'test-value',
      mergedIntoBranchId: 'test-value',
      mergedFromBranchId: 'test-value',
      mergedFromVersionId: 'test-value',
      rebasedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outOfBranchParentId', () => {
    const value = {
      inBranchParentId: 'test-value',
      mergedIntoBranchId: 'test-value',
      mergedFromBranchId: 'test-value',
      mergedFromVersionId: 'test-value',
      rebasedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedIntoBranchId', () => {
    const value = {
      inBranchParentId: 'test-value',
      outOfBranchParentId: 'test-value',
      mergedFromBranchId: 'test-value',
      mergedFromVersionId: 'test-value',
      rebasedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedFromBranchId', () => {
    const value = {
      inBranchParentId: 'test-value',
      outOfBranchParentId: 'test-value',
      mergedIntoBranchId: 'test-value',
      mergedFromVersionId: 'test-value',
      rebasedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergedFromVersionId', () => {
    const value = {
      inBranchParentId: 'test-value',
      outOfBranchParentId: 'test-value',
      mergedIntoBranchId: 'test-value',
      mergedFromBranchId: 'test-value',
      rebasedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit rebasedFromVersionId', () => {
    const value = {
      inBranchParentId: 'test-value',
      outOfBranchParentId: 'test-value',
      mergedIntoBranchId: 'test-value',
      mergedFromBranchId: 'test-value',
      mergedFromVersionId: 'test-value',
    } as never;
    const wire = agentVersionParentsRequest.jsonOrThrow(value);
    const roundTripped = agentVersionParentsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
