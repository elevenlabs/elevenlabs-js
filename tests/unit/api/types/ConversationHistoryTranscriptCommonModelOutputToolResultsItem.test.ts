import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptCommonModelOutputToolResultsItem,
  conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest,
  conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptCommonModelOutputToolResultsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptCommonModelOutputToolResultsItem', () => {
  it('accepts branch: ConversationHistoryTranscriptOtherToolsResultCommonModel', () => {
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
      type: 'client',
    } as never;
    expect(() =>
      conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse.parseOrThrow(
        conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryTranscriptSystemToolResultCommonModelOutput', () => {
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
      type: 'system',
      result: { reason: 'test-value', message: 'test-value', resultType: 'end_call_success' },
    } as never;
    expect(() =>
      conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse.parseOrThrow(
        conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryTranscriptApiIntegrationWebhookToolsResultCommonModelOutput', () => {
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
    expect(() =>
      conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse.parseOrThrow(
        conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryTranscriptWorkflowToolsResultCommonModelOutput', () => {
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
      type: 'workflow',
      result: {},
    } as never;
    expect(() =>
      conversationHistoryTranscriptCommonModelOutputToolResultsItemResponse.parseOrThrow(
        conversationHistoryTranscriptCommonModelOutputToolResultsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
