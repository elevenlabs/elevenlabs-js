import { describe, it, expect } from '@jest/globals';
import {
  campaignConfigOutput,
  campaignConfigOutputRequest,
  campaignConfigOutputResponse,
} from '../../../../src/api/types/CampaignConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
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
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
      agentPolicies: {
        key: {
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
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
      },
      whatsappVoicePolicy: {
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
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
    } as never;
    const wire = campaignConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = campaignConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit policy', () => {
    const value = {
      agentPolicies: {
        key: {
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
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
      },
      whatsappVoicePolicy: {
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
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
    } as never;
    const wire = campaignConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = campaignConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentPolicies', () => {
    const value = {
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
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
      whatsappVoicePolicy: {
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
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
    } as never;
    const wire = campaignConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = campaignConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappVoicePolicy', () => {
    const value = {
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
          { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
      agentPolicies: {
        key: {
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
            { weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] },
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
      },
    } as never;
    const wire = campaignConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = campaignConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
