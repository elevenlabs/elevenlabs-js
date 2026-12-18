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
import { AudioClient } from '../../../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/samples/resources/audio/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AudioClient (wire)', () => {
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
            audio_base_64: 'test-value',
            voice_id: 'test-value',
            sample_id: 'test-value',
            media_type: 'test-value',
            duration_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AudioClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value', { removeBackgroundNoise: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('remove_background_noise')).toBe('true');
    expect(result).toEqual({
      audioBase64: 'test-value',
      voiceId: 'test-value',
      sampleId: 'test-value',
      mediaType: 'test-value',
      durationSecs: 1,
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

    const service = new AudioClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.get('test-value', 'test-value', { removeBackgroundNoise: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.get('test-value', 'test-value', { removeBackgroundNoise: true }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
