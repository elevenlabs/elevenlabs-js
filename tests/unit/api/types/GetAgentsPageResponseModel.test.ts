import { describe, it, expect } from '@jest/globals';
import {
  getAgentsPageResponseModel,
  getAgentsPageResponseModelRequest,
  getAgentsPageResponseModelResponse,
} from '../../../../src/api/types/GetAgentsPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAgentsPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agents: [
        {
          agentId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          tags: ['test-value'],
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          lastCallTimeUnixSecs: 1,
          archived: true,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getAgentsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      agents: [
        {
          agentId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          tags: ['test-value'],
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          lastCallTimeUnixSecs: 1,
          archived: true,
        },
      ],
      hasMore: true,
    } as never;
    const wire = getAgentsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAgentsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
