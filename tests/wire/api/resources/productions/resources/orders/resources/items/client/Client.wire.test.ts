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
import { ItemsClient } from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/items/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ItemsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('upsert sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ item_id: 'test-value', quote: { amount_usd: 1 } }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.upsert('test-value', {
      request: {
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
        itemId: 'test-value',
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      request: {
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
        item_id: 'test-value',
      },
    });
    expect(result).toEqual({ itemId: 'test-value', quote: { amountUsd: 1 } });
  });

  it('upsert decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ItemsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.upsert('test-value', {
        request: {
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
          itemId: 'test-value',
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.upsert('test-value', {
        request: {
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
          itemId: 'test-value',
        },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('remove sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new ItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.remove('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ success: true });
  });

  it('remove decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ItemsClient({ baseUrl } as BaseClientOptions);

    await expect(service.remove('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.remove('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
