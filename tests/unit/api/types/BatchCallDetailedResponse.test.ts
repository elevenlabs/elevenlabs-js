import { describe, it, expect } from '@jest/globals';
import {
  batchCallDetailedResponse,
  batchCallDetailedResponseRequest,
  batchCallDetailedResponseResponse,
} from '../../../../src/api/types/BatchCallDetailedResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BatchCallDetailedResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
          status: 'pending',
          createdAtUnix: 1,
          updatedAtUnix: 1,
          conversationId: 'test-value',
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
    } as never;
    const wire = batchCallDetailedResponseRequest.jsonOrThrow(value);
    const roundTripped = batchCallDetailedResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      phoneNumberId: 'test-value',
      phoneProvider: 'twilio',
      whatsappParams: {
        whatsappPhoneNumberId: 'test-value',
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      },
      name: 'test-value',
      agentId: 'test-value',
      branchId: 'test-value',
      environment: 'test-value',
      createdAtUnix: 1,
      scheduledTimeUnix: 1,
      timezone: 'test-value',
      totalCallsDispatched: 1,
      totalCallsScheduled: 1,
      totalCallsFinished: 1,
      lastUpdatedAtUnix: 1,
      status: 'pending',
      retryCount: 1,
      telephonyCallConfig: {
        ringingTimeoutSecs: 1,
        twilioCallRecordingEnabled: true,
        twilioMachineDetection: {},
      },
      targetConcurrencyLimit: 1,
      agentName: 'test-value',
      branchName: 'test-value',
      recipients: [
        {
          id: 'test-value',
          phoneNumber: 'test-value',
          whatsappUserId: 'test-value',
          status: 'pending',
          createdAtUnix: 1,
          updatedAtUnix: 1,
          conversationId: 'test-value',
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
    } as unknown;
    expect(() => batchCallDetailedResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
