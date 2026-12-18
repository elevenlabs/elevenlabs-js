import { describe, it, expect } from '@jest/globals';
import {
  agentSummaryBatchSuccessfulResponseModel,
  agentSummaryBatchSuccessfulResponseModelRequest,
  agentSummaryBatchSuccessfulResponseModelResponse,
} from '../../../../src/api/types/AgentSummaryBatchSuccessfulResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentSummaryBatchSuccessfulResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      data: {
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
    } as never;
    const wire = agentSummaryBatchSuccessfulResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentSummaryBatchSuccessfulResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
