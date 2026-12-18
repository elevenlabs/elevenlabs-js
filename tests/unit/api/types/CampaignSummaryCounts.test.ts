import { describe, it, expect } from '@jest/globals';
import {
  campaignSummaryCounts,
  campaignSummaryCountsRequest,
  campaignSummaryCountsResponse,
} from '../../../../src/api/types/CampaignSummaryCounts';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignSummaryCounts', () => {
  it('round-trips fully populated', () => {
    const value = {
      leads: 1,
      terminalLeads: 1,
      openAttention: 1,
      delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
    } as never;
    const wire = campaignSummaryCountsRequest.jsonOrThrow(value);
    const roundTripped = campaignSummaryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit delivery', () => {
    const value = { leads: 1, terminalLeads: 1, openAttention: 1 } as never;
    const wire = campaignSummaryCountsRequest.jsonOrThrow(value);
    const roundTripped = campaignSummaryCountsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric leads', () => {
    const value = {
      leads: 'not-a-number',
      terminalLeads: 1,
      openAttention: 1,
      delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
    } as unknown;
    expect(() => campaignSummaryCountsRequest.jsonOrThrow(value)).toThrow();
  });
});
