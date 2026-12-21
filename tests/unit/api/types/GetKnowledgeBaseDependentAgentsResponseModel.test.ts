import { describe, it, expect } from '@jest/globals';
import {
  getKnowledgeBaseDependentAgentsResponseModel,
  getKnowledgeBaseDependentAgentsResponseModelRequest,
  getKnowledgeBaseDependentAgentsResponseModelResponse,
} from '../../../../src/api/types/GetKnowledgeBaseDependentAgentsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKnowledgeBaseDependentAgentsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      branches: [
        {
          agentId: 'test-value',
          agentName: 'test-value',
          branchId: 'test-value',
          branchName: 'test-value',
          isMain: true,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getKnowledgeBaseDependentAgentsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseDependentAgentsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branches', () => {
    const value = {
      agents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getKnowledgeBaseDependentAgentsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseDependentAgentsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      agents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      branches: [
        {
          agentId: 'test-value',
          agentName: 'test-value',
          branchId: 'test-value',
          branchName: 'test-value',
          isMain: true,
        },
      ],
      hasMore: true,
    } as never;
    const wire = getKnowledgeBaseDependentAgentsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseDependentAgentsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
