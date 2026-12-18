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
import { WebhooksClient } from '../../../../../../src/api/resources/webhooks/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('WebhooksClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            webhooks: [
              {
                name: 'test-value',
                webhook_id: 'test-value',
                webhook_url: 'test-value',
                is_disabled: true,
                is_auto_disabled: true,
                created_at_unix: 1,
                auth_type: 'hmac',
                usage: [{ usage_type: 'ConvAI Agent Settings' }],
                events: ['voice_library_removal_notice'],
                most_recent_failure_error_code: 1,
                most_recent_failure_timestamp: 1,
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ includeUsages: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('include_usages')).toBe('true');
    expect(result).toEqual({
      webhooks: [
        {
          name: 'test-value',
          webhookId: 'test-value',
          webhookUrl: 'test-value',
          isDisabled: true,
          isAutoDisabled: true,
          createdAtUnix: 1,
          authType: 'hmac',
          usage: [{ usageType: 'ConvAI Agent Settings' }],
          events: ['voice_library_removal_notice'],
          mostRecentFailureErrorCode: 1,
          mostRecentFailureTimestamp: 1,
        },
      ],
    });
  });

  it('list decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);

    await expect(service.list({ includeUsages: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list({ includeUsages: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({ webhook_id: 'test-value', webhook_secret: 'test-value' }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      settings: {
        authType: 'hmac',
        name: 'test-value',
        webhookUrl: 'test-value',
        requestHeaders: { key: 'test-value' },
        logRedactedFields: ['test-value'],
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      settings: {
        auth_type: 'hmac',
        name: 'test-value',
        webhook_url: 'test-value',
        request_headers: { key: 'test-value' },
        log_redacted_fields: ['test-value'],
      },
    });
    expect(result).toEqual({ webhookId: 'test-value', webhookSecret: 'test-value' });
  });

  it('create decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        settings: {
          authType: 'hmac',
          name: 'test-value',
          webhookUrl: 'test-value',
          requestHeaders: { key: 'test-value' },
          logRedactedFields: ['test-value'],
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        settings: {
          authType: 'hmac',
          name: 'test-value',
          webhookUrl: 'test-value',
          requestHeaders: { key: 'test-value' },
          logRedactedFields: ['test-value'],
        },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      isDisabled: true,
      name: 'test-value',
      retryEnabled: true,
      requestHeaders: { key: 'test-value' },
      events: ['voice_library_removal_notice'],
      logRedactedFields: ['test-value'],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      is_disabled: true,
      name: 'test-value',
      retry_enabled: true,
      request_headers: { key: 'test-value' },
      events: ['voice_library_removal_notice'],
      log_redacted_fields: ['test-value'],
    });
    expect(result).toEqual({ status: 'test-value' });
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

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        isDisabled: true,
        name: 'test-value',
        retryEnabled: true,
        requestHeaders: { key: 'test-value' },
        events: ['voice_library_removal_notice'],
        logRedactedFields: ['test-value'],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        isDisabled: true,
        name: 'test-value',
        retryEnabled: true,
        requestHeaders: { key: 'test-value' },
        events: ['voice_library_removal_notice'],
        logRedactedFields: ['test-value'],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ status: 'test-value' });
  });

  it('delete decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('test sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            delivery_id: 'test-value',
            outcome: 'delivered',
            response_code: 1,
            latency_ms: 1,
            response_content_type: 'test-value',
            response_body_bytes: 1,
            failure_origin: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);
    const result = await service.test('test-value', { webhookType: 'project_conversion_status' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ webhook_type: 'project_conversion_status' });
    expect(result).toEqual({
      deliveryId: 'test-value',
      outcome: 'delivered',
      responseCode: 1,
      latencyMs: 1,
      responseContentType: 'test-value',
      responseBodyBytes: 1,
      failureOrigin: 'test-value',
    });
  });

  it('test decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.test('test-value', { webhookType: 'project_conversion_status' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.test('test-value', { webhookType: 'project_conversion_status' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('redeliver sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            delivery_id: 'test-value',
            outcome: 'delivered',
            response_code: 1,
            latency_ms: 1,
            response_content_type: 'test-value',
            response_body_bytes: 1,
            failure_origin: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);
    const result = await service.redeliver('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      deliveryId: 'test-value',
      outcome: 'delivered',
      responseCode: 1,
      latencyMs: 1,
      responseContentType: 'test-value',
      responseBodyBytes: 1,
      failureOrigin: 'test-value',
    });
  });

  it('redeliver decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new WebhooksClient({ baseUrl } as BaseClientOptions);

    await expect(service.redeliver('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.redeliver('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
