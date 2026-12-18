import { describe, it, expect } from '@jest/globals';
import {
  getWorkspaceSecretsResponseModel,
  getWorkspaceSecretsResponseModelRequest,
  getWorkspaceSecretsResponseModelResponse,
} from '../../../../src/api/types/GetWorkspaceSecretsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetWorkspaceSecretsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      secrets: [
        {
          type: 'stored',
          secretId: 'test-value',
          name: 'test-value',
          usedBy: {
            tools: [
              {
                id: 'test-value',
                name: 'test-value',
                createdAtUnixSecs: 1,
                accessLevel: 'admin',
                type: 'available',
              },
            ],
            toolsHasMore: true,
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
            agentsHasMore: true,
            phoneNumbersHasMore: true,
            others: ['conversation_initiation_webhook'],
          },
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = getWorkspaceSecretsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getWorkspaceSecretsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      secrets: [
        {
          type: 'stored',
          secretId: 'test-value',
          name: 'test-value',
          usedBy: {
            tools: [
              {
                id: 'test-value',
                name: 'test-value',
                createdAtUnixSecs: 1,
                accessLevel: 'admin',
                type: 'available',
              },
            ],
            toolsHasMore: true,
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
            agentsHasMore: true,
            phoneNumbersHasMore: true,
            others: ['conversation_initiation_webhook'],
          },
        },
      ],
    } as never;
    const wire = getWorkspaceSecretsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getWorkspaceSecretsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
