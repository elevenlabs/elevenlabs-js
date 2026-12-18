import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputRequest,
  conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'api_integration_webhook',
      integrationId: 'test-value',
      credentialId: 'test-value',
      integrationConnectionId: 'test-value',
    } as never;
    const wire =
      conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string requestId', () => {
    const value = {
      requestId: 42,
      toolName: 'test-value',
      toolId: 'test-value',
      resultValue: 'test-value',
      isError: true,
      isBlocked: true,
      toolHasBeenCalled: true,
      toolLatencySecs: 1,
      errorType: 'test-value',
      rawErrorMessage: 'test-value',
      dynamicVariableUpdates: [
        {
          variableName: 'test-value',
          oldValue: 'test-value',
          newValue: 'test-value',
          updatedAt: 1,
          toolName: 'test-value',
          toolRequestId: 'test-value',
        },
      ],
      type: 'api_integration_webhook',
      integrationId: 'test-value',
      credentialId: 'test-value',
      integrationConnectionId: 'test-value',
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutputRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
