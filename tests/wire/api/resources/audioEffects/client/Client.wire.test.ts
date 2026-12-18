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
import { AudioEffectsClient } from '../../../../../../src/api/resources/audioEffects/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AudioEffectsClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('getCatalog sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            filter_presets: [
              { filter_preset_id: 'test-value', name: 'test-value', description: 'test-value' },
            ],
            environments: [
              { environment_id: 'test-value', name: 'test-value', description: 'test-value' },
            ],
            background_noises: [
              { background_noise_id: 'test-value', name: 'test-value', description: 'test-value' },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AudioEffectsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getCatalog();

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(result).toEqual({
      filterPresets: [
        { filterPresetId: 'test-value', name: 'test-value', description: 'test-value' },
      ],
      environments: [
        { environmentId: 'test-value', name: 'test-value', description: 'test-value' },
      ],
      backgroundNoises: [
        { backgroundNoiseId: 'test-value', name: 'test-value', description: 'test-value' },
      ],
    });
  });

  it('getCatalog decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AudioEffectsClient({ baseUrl } as BaseClientOptions);

    await expect(service.getCatalog()).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.getCatalog()).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
