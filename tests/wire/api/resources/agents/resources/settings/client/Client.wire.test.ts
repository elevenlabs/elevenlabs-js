import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { SettingsClient } from '../../../../../../../../src/api/resources/agents/resources/settings/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SettingsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            conversation_initiation_client_data_webhook: {
              url: 'test-value',
              request_headers: { key: 'test-value' },
            },
            webhooks: {
              post_call_webhook_id: 'test-value',
              events: ['transcript'],
              transcript_format: 'json',
              include_envelope: true,
              exclude_transcript: true,
              lite_payload: true,
              audio_as_url: true,
              send_audio: true,
            },
            can_use_mcp_servers: true,
            rag_retention_period_days: 30,
            conversation_embedding_retention_days: 365,
            default_livekit_stack: 'standard',
            user_memory: { retention_days: 3650 },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SettingsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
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
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SettingsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            conversation_initiation_client_data_webhook: {
              url: 'test-value',
              request_headers: { key: 'test-value' },
            },
            webhooks: {
              post_call_webhook_id: 'test-value',
              events: ['transcript'],
              transcript_format: 'json',
              include_envelope: true,
              exclude_transcript: true,
              lite_payload: true,
              audio_as_url: true,
              send_audio: true,
            },
            can_use_mcp_servers: true,
            rag_retention_period_days: 30,
            conversation_embedding_retention_days: 365,
            default_livekit_stack: 'standard',
            user_memory: { retention_days: 3650 },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SettingsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update({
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
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(JSON.parse(init.body as string)).toEqual({
      conversation_initiation_client_data_webhook: {
        url: 'test-value',
        request_headers: { key: 'test-value' },
      },
      webhooks: {
        post_call_webhook_id: 'test-value',
        events: ['transcript'],
        transcript_format: 'json',
        include_envelope: true,
        exclude_transcript: true,
        lite_payload: true,
        audio_as_url: true,
        send_audio: true,
      },
      can_use_mcp_servers: true,
      rag_retention_period_days: 30,
      conversation_embedding_retention_days: 365,
      default_livekit_stack: 'standard',
      user_memory: { retention_days: 3650 },
    });
    expect(result).toEqual({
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
    });
  });

  it('update decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SettingsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update({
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
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update({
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
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
