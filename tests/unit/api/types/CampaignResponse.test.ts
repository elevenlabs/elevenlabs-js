import { describe, it, expect } from '@jest/globals';
import {
  campaignResponse,
  campaignResponseRequest,
  campaignResponseResponse,
} from '../../../../src/api/types/CampaignResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      campaignId: 'test-value',
      callName: 'test-value',
      agentId: 'test-value',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      status: 'draft',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      source: 'ui',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      updatedAtUnix: 1,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      channel: 'phone',
      mode: 'voice',
      counts: {
        leads: 1,
        terminalLeads: 1,
        openAttention: 1,
        delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
      },
      agentName: 'test-value',
    } as never;
    const wire = campaignResponseRequest.jsonOrThrow(value);
    const roundTripped = campaignResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string campaignId', () => {
    const value = {
      campaignId: 42,
      callName: 'test-value',
      agentId: 'test-value',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
      status: 'draft',
      policy: {
        timezone: 'test-value',
        retry: {
          retryDelaySeconds: 1,
          maxShortRetries: 0,
          maxTotalCalls: 1,
          maxCallbacks: 0,
          maxRedirects: 0,
          rotateStepSeconds: 1,
          maxConsecutiveFailuresPerNumber: 1,
        },
        callingPeriods: [
          { weekdays: [1], intervals: [{ start: 'test-value', end: 'test-value' }] },
        ],
        dateOverrides: [{ startDate: 'test-value', endDate: 'test-value', name: 'test-value' }],
        dataCollection: {
          callbackTime: 'test-value',
          redirectPhoneNumber: 'test-value',
          stop: 'test-value',
          mappings: { key: 'test-value' },
        },
        followupContext: {
          callType: true,
          previousConversationId: true,
          previousSummary: true,
          previousTranscript: true,
        },
      },
      variant: 'simple',
      source: 'ui',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      updatedAtUnix: 1,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      channel: 'phone',
      mode: 'voice',
      counts: {
        leads: 1,
        terminalLeads: 1,
        openAttention: 1,
        delivery: { sent: 1, delivered: 1, read: 1, replied: 1, failed: 1 },
      },
      agentName: 'test-value',
    } as unknown;
    expect(() => campaignResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
