import { describe, it, expect } from '@jest/globals';
import {
  batchCallingCampaignInformation,
  batchCallingCampaignInformationRequest,
  batchCallingCampaignInformationResponse,
} from '../../../../src/api/types/BatchCallingCampaignInformation';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BatchCallingCampaignInformation', () => {
  it('round-trips fully populated', () => {
    const value = {
      campaignId: 'test-value',
      campaignLeadId: 'test-value',
      coldAttempt: 1,
      conversationType: 'initial',
    } as never;
    const wire = batchCallingCampaignInformationRequest.jsonOrThrow(value);
    const roundTripped = batchCallingCampaignInformationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit coldAttempt', () => {
    const value = {
      campaignId: 'test-value',
      campaignLeadId: 'test-value',
      conversationType: 'initial',
    } as never;
    const wire = batchCallingCampaignInformationRequest.jsonOrThrow(value);
    const roundTripped = batchCallingCampaignInformationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationType', () => {
    const value = {
      campaignId: 'test-value',
      campaignLeadId: 'test-value',
      coldAttempt: 1,
    } as never;
    const wire = batchCallingCampaignInformationRequest.jsonOrThrow(value);
    const roundTripped = batchCallingCampaignInformationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string campaignId', () => {
    const value = {
      campaignId: 42,
      campaignLeadId: 'test-value',
      coldAttempt: 1,
      conversationType: 'initial',
    } as unknown;
    expect(() => batchCallingCampaignInformationRequest.jsonOrThrow(value)).toThrow();
  });
});
