import { describe, it, expect } from '@jest/globals';
import {
  campaignCallsResponse,
  campaignCallsResponseRequest,
  campaignCallsResponseResponse,
} from '../../../../src/api/types/CampaignCallsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignCallsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      calls: [
        {
          intentId: 'test-value',
          leadId: 'test-value',
          intentType: 'initial',
          coldAttempt: 1,
          status: 'queued',
          phoneNumber: 'test-value',
          scheduledTimeUnix: 1,
          conversationId: 'test-value',
          outcome: 'pending',
          callResult: 'answered',
          outcomeAtUnix: 1,
          decisionDisposition: 'completed',
          collectedDynamicVariables: { key: {} },
          delivery: {
            status: 'pending',
            stage: 'queued',
            sentAtUnix: 1,
            deliveredAtUnix: 1,
            readAtUnix: 1,
            repliedAtUnix: 1,
            failedAtUnix: 1,
            errorMessage: 'test-value',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = campaignCallsResponseRequest.jsonOrThrow(value);
    const roundTripped = campaignCallsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
