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
import { OrdersClient } from '../../../../../../../../src/api/resources/productions/resources/orders/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('OrdersClient (wire)', () => {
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
            orders: [
              {
                order_id: 'test-value',
                name: 'test-value',
                state: 'open',
                total_amount_usd: 1,
                sandbox: true,
                submitted_at: '2024-01-01T00:00:00.000Z',
                updated_at: '2024-01-01T00:00:00.000Z',
                cancel_reason: 'test-value',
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

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 100,
      offset: 0,
      status: [],
      startDate: new Date('2024-01-01T00:00:00.000Z'),
      endDate: new Date('2024-01-01T00:00:00.000Z'),
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('100');
    expect(parsedUrl.searchParams.get('offset')).toBe('0');
    // 'status' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('status')).toBe(false);
    expect(parsedUrl.searchParams.get('start_date')).toBe('2024-01-01T00:00:00.000Z');
    expect(parsedUrl.searchParams.get('end_date')).toBe('2024-01-01T00:00:00.000Z');
    expect(result).toEqual({
      orders: [
        {
          orderId: 'test-value',
          name: 'test-value',
          state: 'open',
          totalAmountUsd: 1,
          sandbox: true,
          submittedAt: new Date('2024-01-01T00:00:00.000Z'),
          updatedAt: new Date('2024-01-01T00:00:00.000Z'),
          cancelReason: 'test-value',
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

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 100,
        offset: 0,
        status: [],
        startDate: new Date('2024-01-01T00:00:00.000Z'),
        endDate: new Date('2024-01-01T00:00:00.000Z'),
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 100,
        offset: 0,
        status: [],
        startDate: new Date('2024-01-01T00:00:00.000Z'),
        endDate: new Date('2024-01-01T00:00:00.000Z'),
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ order_id: 'test-value', sandbox: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({ sandbox: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ sandbox: true });
    expect(result).toEqual({ orderId: 'test-value', sandbox: true });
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

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);

    await expect(service.create({ sandbox: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.create({ sandbox: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            order_id: 'test-value',
            name: 'test-value',
            state: 'open',
            items: [
              {
                item_id: 'test-value',
                item: {
                  media_id: 'test-value',
                  source_language: 'test-value',
                  destination_languages: ['test-value'],
                  include_captions: true,
                  include_source_captions: true,
                  instructions: 'test-value',
                  captions_sdh: true,
                  kind: 'dub',
                },
                quote: { amount_usd: 1 },
              },
            ],
            total_amount_usd: 1,
            sandbox: true,
            created_at: '2024-01-01T00:00:00.000Z',
            submitted_at: '2024-01-01T00:00:00.000Z',
            paid_at: '2024-01-01T00:00:00.000Z',
            accepted_at: '2024-01-01T00:00:00.000Z',
            completed_at: '2024-01-01T00:00:00.000Z',
            cancel_reason: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      orderId: 'test-value',
      name: 'test-value',
      state: 'open',
      items: [
        {
          itemId: 'test-value',
          item: {
            mediaId: 'test-value',
            sourceLanguage: 'test-value',
            destinationLanguages: ['test-value'],
            includeCaptions: true,
            includeSourceCaptions: true,
            instructions: 'test-value',
            captionsSdh: true,
            kind: 'dub',
          },
          quote: { amountUsd: 1 },
        },
      ],
      totalAmountUsd: 1,
      sandbox: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
      paidAt: new Date('2024-01-01T00:00:00.000Z'),
      acceptedAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      cancelReason: 'test-value',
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

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ name: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', { request: { name: 'test-value' } });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ request: { name: 'test-value' } });
    expect(result).toEqual({ name: 'test-value' });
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

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', { request: { name: 'test-value' } }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', { request: { name: 'test-value' } }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('submit sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            order_id: 'test-value',
            state: 'open',
            submitted_at: '2024-01-01T00:00:00.000Z',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);
    const result = await service.submit('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      orderId: 'test-value',
      state: 'open',
      submittedAt: new Date('2024-01-01T00:00:00.000Z'),
    });
  });

  it('submit decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new OrdersClient({ baseUrl } as BaseClientOptions);

    await expect(service.submit('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.submit('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
