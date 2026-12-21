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
import { AttentionClient } from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/attention/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AttentionClient (wire)', () => {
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
            attention: [
              {
                attention_id: 'test-value',
                campaign_id: 'test-value',
                reason: 'test-value',
                detail: 'test-value',
                status: 'open',
                retryable: true,
                resolution: 'test-value',
                created_at_unix: 1,
                updated_at_unix: 1,
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AttentionClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      campaignId: 'test-value',
      includeResolved: true,
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('campaign_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('include_resolved')).toBe('true');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      attention: [
        {
          attentionId: 'test-value',
          campaignId: 'test-value',
          reason: 'test-value',
          detail: 'test-value',
          status: 'open',
          retryable: true,
          resolution: 'test-value',
          createdAtUnix: 1,
          updatedAtUnix: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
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

    const service = new AttentionClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        campaignId: 'test-value',
        includeResolved: true,
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        campaignId: 'test-value',
        includeResolved: true,
        pageSize: 1,
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('retry sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            attention_id: 'test-value',
            campaign_id: 'test-value',
            reason: 'test-value',
            detail: 'test-value',
            status: 'open',
            retryable: true,
            resolution: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AttentionClient({ baseUrl } as BaseClientOptions);
    const result = await service.retry('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      attentionId: 'test-value',
      campaignId: 'test-value',
      reason: 'test-value',
      detail: 'test-value',
      status: 'open',
      retryable: true,
      resolution: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    });
  });

  it('retry decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AttentionClient({ baseUrl } as BaseClientOptions);

    await expect(service.retry('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.retry('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('resolve sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            attention_id: 'test-value',
            campaign_id: 'test-value',
            reason: 'test-value',
            detail: 'test-value',
            status: 'open',
            retryable: true,
            resolution: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AttentionClient({ baseUrl } as BaseClientOptions);
    const result = await service.resolve('test-value', { resolution: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ resolution: 'test-value' });
    expect(result).toEqual({
      attentionId: 'test-value',
      campaignId: 'test-value',
      reason: 'test-value',
      detail: 'test-value',
      status: 'open',
      retryable: true,
      resolution: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    });
  });

  it('resolve decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AttentionClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.resolve('test-value', { resolution: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.resolve('test-value', { resolution: 'test-value' })).rejects.toMatchObject(
      { body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] } },
    );
  });
});
