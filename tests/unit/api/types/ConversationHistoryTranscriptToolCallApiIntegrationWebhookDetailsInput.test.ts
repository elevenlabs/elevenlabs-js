import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput', () => {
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
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit integrationId', () => {
    const value = {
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
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit credentialId', () => {
    const value = {
      integrationId: 'test-value',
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
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit integrationConnectionId', () => {
    const value = {
      integrationId: 'test-value',
      credentialId: 'test-value',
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
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit functionDetails', () => {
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
    } as never;
    const wire =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInputResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
