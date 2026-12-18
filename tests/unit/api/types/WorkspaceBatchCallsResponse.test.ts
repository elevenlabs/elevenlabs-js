import { describe, it, expect } from '@jest/globals';
import {
  workspaceBatchCallsResponse,
  workspaceBatchCallsResponseRequest,
  workspaceBatchCallsResponseResponse,
} from '../../../../src/api/types/WorkspaceBatchCallsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceBatchCallsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      batchCalls: [
        {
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
          telephonyCallConfig: { ringingTimeoutSecs: 1, twilioCallRecordingEnabled: true },
          targetConcurrencyLimit: 1,
          agentName: 'test-value',
          branchName: 'test-value',
        },
      ],
      nextDoc: 'test-value',
      hasMore: true,
    } as never;
    const wire = workspaceBatchCallsResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceBatchCallsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextDoc', () => {
    const value = {
      batchCalls: [
        {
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
          telephonyCallConfig: { ringingTimeoutSecs: 1, twilioCallRecordingEnabled: true },
          targetConcurrencyLimit: 1,
          agentName: 'test-value',
          branchName: 'test-value',
        },
      ],
      hasMore: true,
    } as never;
    const wire = workspaceBatchCallsResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceBatchCallsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      batchCalls: [
        {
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
          telephonyCallConfig: { ringingTimeoutSecs: 1, twilioCallRecordingEnabled: true },
          targetConcurrencyLimit: 1,
          agentName: 'test-value',
          branchName: 'test-value',
        },
      ],
      nextDoc: 'test-value',
    } as never;
    const wire = workspaceBatchCallsResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceBatchCallsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
