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
import { ContentProvenanceClient } from '../../../../../../src/api/resources/contentProvenance/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ContentProvenanceClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('watermark sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            is_detected: true,
            details: {
              product: 'test-value',
              model: 'test-value',
              generated_at: 'test-value',
              unique_id: 'test-value',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ContentProvenanceClient({ baseUrl } as BaseClientOptions);
    const result = await service.watermark({ file: new ArrayBuffer(0), version: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('version')).toBe(String('test-value'));
    expect(result).toEqual({
      isDetected: true,
      details: {
        product: 'test-value',
        model: 'test-value',
        generatedAt: 'test-value',
        uniqueId: 'test-value',
      },
    });
  });

  it('watermark decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ContentProvenanceClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.watermark({ file: new ArrayBuffer(0), version: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.watermark({ file: new ArrayBuffer(0), version: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
