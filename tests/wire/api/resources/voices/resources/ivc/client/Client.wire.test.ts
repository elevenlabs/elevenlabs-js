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
import { IvcClient } from '../../../../../../../../src/api/resources/voices/resources/ivc/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('IvcClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('create sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            voice_id: 'test-value',
            requires_verification: true,
            library_voice_match: { library_voice_id: 'test-value', public_owner_id: 'test-value' },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new IvcClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
      description: 'test-value',
      labels: { key: 'test-value' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.getAll('files')).toHaveLength(1);
    expect(formData.getAll('files')[0]).toBeInstanceOf(Blob);
    expect(formData.get('remove_background_noise')).toBe(String(true));
    expect(formData.get('description')).toBe(String('test-value'));
    expect(result).toEqual({
      voiceId: 'test-value',
      requiresVerification: true,
      libraryVoiceMatch: { libraryVoiceId: 'test-value', publicOwnerId: 'test-value' },
    });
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

    const service = new IvcClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        files: [new ArrayBuffer(0)],
        removeBackgroundNoise: true,
        description: 'test-value',
        labels: { key: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        files: [new ArrayBuffer(0)],
        removeBackgroundNoise: true,
        description: 'test-value',
        labels: { key: 'test-value' },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
