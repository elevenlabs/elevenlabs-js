import { describe, it, expect } from '@jest/globals';
import {
  getConvAiSettingsResponseModel,
  getConvAiSettingsResponseModelRequest,
  getConvAiSettingsResponseModelResponse,
} from '../../../../src/api/types/GetConvAiSettingsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetConvAiSettingsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      canUseMcpServers: true,
      ragRetentionPeriodDays: 30,
      conversationEmbeddingRetentionDays: 365,
      defaultLivekitStack: 'standard',
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientDataWebhook', () => {
    const value = {
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      canUseMcpServers: true,
      ragRetentionPeriodDays: 30,
      conversationEmbeddingRetentionDays: 365,
      defaultLivekitStack: 'standard',
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhooks', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      canUseMcpServers: true,
      ragRetentionPeriodDays: 30,
      conversationEmbeddingRetentionDays: 365,
      defaultLivekitStack: 'standard',
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit canUseMcpServers', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      ragRetentionPeriodDays: 30,
      conversationEmbeddingRetentionDays: 365,
      defaultLivekitStack: 'standard',
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ragRetentionPeriodDays', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      canUseMcpServers: true,
      conversationEmbeddingRetentionDays: 365,
      defaultLivekitStack: 'standard',
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationEmbeddingRetentionDays', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      canUseMcpServers: true,
      ragRetentionPeriodDays: 30,
      defaultLivekitStack: 'standard',
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit defaultLivekitStack', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      canUseMcpServers: true,
      ragRetentionPeriodDays: 30,
      conversationEmbeddingRetentionDays: 365,
      userMemory: { retentionDays: 3650 },
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userMemory', () => {
    const value = {
      conversationInitiationClientDataWebhook: {
        url: 'test-value',
        requestHeaders: { key: 'test-value' },
      },
      webhooks: {
        postCallWebhookId: 'test-value',
        events: ['transcript'],
        transcriptFormat: 'json',
        includeEnvelope: true,
        excludeTranscript: true,
        litePayload: true,
        audioAsUrl: true,
        sendAudio: true,
      },
      canUseMcpServers: true,
      ragRetentionPeriodDays: 30,
      conversationEmbeddingRetentionDays: 365,
      defaultLivekitStack: 'standard',
    } as never;
    const wire = getConvAiSettingsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConvAiSettingsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
