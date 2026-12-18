import { describe, it, expect } from '@jest/globals';
import {
  campaignProgressResponse,
  campaignProgressResponseRequest,
  campaignProgressResponseResponse,
} from '../../../../src/api/types/CampaignProgressResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignProgressResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      leads: {
        total: 1,
        uncalled: 1,
        leadsNeedingAttention: 1,
        active: 1,
        finished: 1,
        finishedByDisposition: { key: 1 },
      },
      conversations: {
        scheduled: 1,
        scheduledByType: { key: 1 },
        awaitingPermission: 1,
        inProgress: 1,
        awaitingAnalysis: 1,
      },
      nextCallTimeUnix: 1,
    } as never;
    const wire = campaignProgressResponseRequest.jsonOrThrow(value);
    const roundTripped = campaignProgressResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
