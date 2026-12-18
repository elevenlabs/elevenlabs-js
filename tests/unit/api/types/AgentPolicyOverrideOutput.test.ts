import { describe, it, expect } from '@jest/globals';
import {
  agentPolicyOverrideOutput,
  agentPolicyOverrideOutputRequest,
  agentPolicyOverrideOutputResponse,
} from '../../../../src/api/types/AgentPolicyOverrideOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentPolicyOverrideOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      timezone: 'test-value',
      retry: {
        retryDelaySeconds: 1,
        maxShortRetries: 0,
        maxTotalCalls: 1,
        maxCallbacks: 0,
        maxRedirects: 0,
        intervalPlacement: 'start',
        rotateStepSeconds: 1,
        maxConsecutiveFailuresPerNumber: 1,
      },
      callingPeriods: [{ weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] }],
      dateOverrides: [
        {
          startDate: 'test-value',
          endDate: 'test-value',
          intervals: [{ start: 'test-value', end: 'test-value' }],
          name: 'test-value',
        },
      ],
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
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timezone', () => {
    const value = {
      retry: {
        retryDelaySeconds: 1,
        maxShortRetries: 0,
        maxTotalCalls: 1,
        maxCallbacks: 0,
        maxRedirects: 0,
        intervalPlacement: 'start',
        rotateStepSeconds: 1,
        maxConsecutiveFailuresPerNumber: 1,
      },
      callingPeriods: [{ weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] }],
      dateOverrides: [
        {
          startDate: 'test-value',
          endDate: 'test-value',
          intervals: [{ start: 'test-value', end: 'test-value' }],
          name: 'test-value',
        },
      ],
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
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit retry', () => {
    const value = {
      timezone: 'test-value',
      callingPeriods: [{ weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] }],
      dateOverrides: [
        {
          startDate: 'test-value',
          endDate: 'test-value',
          intervals: [{ start: 'test-value', end: 'test-value' }],
          name: 'test-value',
        },
      ],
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
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callingPeriods', () => {
    const value = {
      timezone: 'test-value',
      retry: {
        retryDelaySeconds: 1,
        maxShortRetries: 0,
        maxTotalCalls: 1,
        maxCallbacks: 0,
        maxRedirects: 0,
        intervalPlacement: 'start',
        rotateStepSeconds: 1,
        maxConsecutiveFailuresPerNumber: 1,
      },
      dateOverrides: [
        {
          startDate: 'test-value',
          endDate: 'test-value',
          intervals: [{ start: 'test-value', end: 'test-value' }],
          name: 'test-value',
        },
      ],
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
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dateOverrides', () => {
    const value = {
      timezone: 'test-value',
      retry: {
        retryDelaySeconds: 1,
        maxShortRetries: 0,
        maxTotalCalls: 1,
        maxCallbacks: 0,
        maxRedirects: 0,
        intervalPlacement: 'start',
        rotateStepSeconds: 1,
        maxConsecutiveFailuresPerNumber: 1,
      },
      callingPeriods: [{ weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] }],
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
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dataCollection', () => {
    const value = {
      timezone: 'test-value',
      retry: {
        retryDelaySeconds: 1,
        maxShortRetries: 0,
        maxTotalCalls: 1,
        maxCallbacks: 0,
        maxRedirects: 0,
        intervalPlacement: 'start',
        rotateStepSeconds: 1,
        maxConsecutiveFailuresPerNumber: 1,
      },
      callingPeriods: [{ weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] }],
      dateOverrides: [
        {
          startDate: 'test-value',
          endDate: 'test-value',
          intervals: [{ start: 'test-value', end: 'test-value' }],
          name: 'test-value',
        },
      ],
      followupContext: {
        callType: true,
        previousConversationId: true,
        previousSummary: true,
        previousTranscript: true,
      },
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit followupContext', () => {
    const value = {
      timezone: 'test-value',
      retry: {
        retryDelaySeconds: 1,
        maxShortRetries: 0,
        maxTotalCalls: 1,
        maxCallbacks: 0,
        maxRedirects: 0,
        intervalPlacement: 'start',
        rotateStepSeconds: 1,
        maxConsecutiveFailuresPerNumber: 1,
      },
      callingPeriods: [{ weekdays: [0], intervals: [{ start: 'test-value', end: 'test-value' }] }],
      dateOverrides: [
        {
          startDate: 'test-value',
          endDate: 'test-value',
          intervals: [{ start: 'test-value', end: 'test-value' }],
          name: 'test-value',
        },
      ],
      dataCollection: {
        callbackTime: 'test-value',
        redirectPhoneNumber: 'test-value',
        stop: 'test-value',
        mappings: { key: 'test-value' },
      },
    } as never;
    const wire = agentPolicyOverrideOutputRequest.jsonOrThrow(value);
    const roundTripped = agentPolicyOverrideOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
