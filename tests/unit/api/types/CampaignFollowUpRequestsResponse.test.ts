import { describe, it, expect } from '@jest/globals';
import {
  campaignFollowUpRequestsResponse,
  campaignFollowUpRequestsResponseRequest,
  campaignFollowUpRequestsResponseResponse,
} from '../../../../src/api/types/CampaignFollowUpRequestsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignFollowUpRequestsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      callbacks: { requested: 1, requestedByDisposition: { key: 1 }, distinctLeads: 1 },
      redirects: { requested: 1, requestedByDisposition: { key: 1 }, distinctLeads: 1 },
    } as never;
    const wire = campaignFollowUpRequestsResponseRequest.jsonOrThrow(value);
    const roundTripped = campaignFollowUpRequestsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
