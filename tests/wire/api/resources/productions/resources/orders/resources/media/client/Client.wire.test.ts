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
import { MediaClient } from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/media/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('MediaClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('register sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ media_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new MediaClient({ baseUrl } as BaseClientOptions);
    const result = await service.register('test-value', {
      declaredLanguage: 'test-value',
      media: new ArrayBuffer(0),
      mediaUrl: 'test-value',
      mediaUrlFilename: 'test-value',
      mediaUrlContentType: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('declared_language')).toBe(String('test-value'));
    expect(formData.get('media')).toBeInstanceOf(Blob);
    expect(formData.get('media_url')).toBe(String('test-value'));
    expect(formData.get('media_url_filename')).toBe(String('test-value'));
    expect(formData.get('media_url_content_type')).toBe(String('test-value'));
    expect(result).toEqual({ mediaId: 'test-value' });
  });

  it('register decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MediaClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.register('test-value', {
        declaredLanguage: 'test-value',
        media: new ArrayBuffer(0),
        mediaUrl: 'test-value',
        mediaUrlFilename: 'test-value',
        mediaUrlContentType: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.register('test-value', {
        declaredLanguage: 'test-value',
        media: new ArrayBuffer(0),
        mediaUrl: 'test-value',
        mediaUrlFilename: 'test-value',
        mediaUrlContentType: 'test-value',
      }),
    ).rejects.toMatchObject({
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
            media_id: 'test-value',
            name: 'test-value',
            content_type: 'test-value',
            language: 'test-value',
            signed_url: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MediaClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      mediaId: 'test-value',
      name: 'test-value',
      contentType: 'test-value',
      language: 'test-value',
      signedUrl: 'test-value',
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

    const service = new MediaClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
