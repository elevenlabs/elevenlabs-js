import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetails,
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest,
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails', () => {
  it('accepts branch: ConversationHistoryTranscriptToolCallWebhookDetails', () => {
    const value = {
      type: 'webhook',
      method: 'test-value',
      url: 'test-value',
      headers: { key: 'test-value' },
      pathParams: { key: 'test-value' },
      queryParams: { key: 'test-value' },
      body: 'test-value',
    } as never;
    expect(() =>
      conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse.parseOrThrow(
        conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryTranscriptToolCallClientDetails', () => {
    const value = { parameters: 'test-value', type: 'client' } as never;
    expect(() =>
      conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse.parseOrThrow(
        conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryTranscriptToolCallMcpDetails', () => {
    const value = {
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      parameters: { key: 'test-value' },
      approvalPolicy: 'test-value',
      requiresApproval: true,
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      type: 'mcp',
    } as never;
    expect(() =>
      conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse.parseOrThrow(
        conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput', () => {
    const value = {
      type: 'api_integration_webhook',
      integrationId: 'test-value',
      credentialId: 'test-value',
      integrationConnectionId: 'test-value',
      webhookDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
      },
      functionDetails: { resolvedParameters: { key: 'test-value' } },
    } as never;
    expect(() =>
      conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse.parseOrThrow(
        conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
