import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputRequest,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      integrationId: 'test-value',
      credentialId: 'test-value',
      integrationConnectionId: 'test-value',
      webhookDetails: {
        type: 'webhook',
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
      },
      functionDetails: { resolvedParameters: { key: 'test-value' } },
    } as never;
    const wire =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string integrationId', () => {
    const value = {
      integrationId: 42,
      credentialId: 'test-value',
      integrationConnectionId: 'test-value',
      webhookDetails: {
        type: 'webhook',
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
      },
      functionDetails: { resolvedParameters: { key: 'test-value' } },
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutputRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
