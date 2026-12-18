import { describe, it, expect } from '@jest/globals';
import {
  submitCampaignRequest,
  submitCampaignRequestRequest,
  submitCampaignRequestResponse,
} from '../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/types/SubmitCampaignRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubmitCampaignRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scheduledTimeUnix', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timezone', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environment', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit targetConcurrencyLimit', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit idempotencyKey', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit policy', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit variant', () => {
    const value = {
      callName: 'test-value',
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as never;
    const wire = submitCampaignRequestRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string callName', () => {
    const value = {
      callName: 42,
      agentId: 'test-value',
      recipients: [
        {
          phoneNumber: 'test-value',
          phoneNumbers: ['test-value'],
          whatsappUserId: 'test-value',
          id: 'test-value',
          timezoneOverride: 'test-value',
          conversationInitiationClientData: {
            customLlmExtraBody: { key: {} },
            userId: 'test-value',
            branchId: 'test-value',
            environment: 'test-value',
            startingWorkflowNodeId: 'test-value',
            procedureIds: ['test-value'],
            startProcedureIds: ['test-value'],
            dynamicVariables: { key: {} },
          },
        },
      ],
      scheduledTimeUnix: 0,
      timezone: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      targetConcurrencyLimit: 1,
      idempotencyKey: 'test-value',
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
      variant: 'simple',
      channelConfig: { agentPhoneNumberId: 'test-value', channel: 'phone' },
    } as unknown;
    expect(() => submitCampaignRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
