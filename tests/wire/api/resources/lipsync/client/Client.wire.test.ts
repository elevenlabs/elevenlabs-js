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
import { LipsyncClient } from '../../../../../../src/api/resources/lipsync/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('LipsyncClient (wire)', () => {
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
            lipsync_id: 'test-value',
            status: 'preparing',
            model_id: 'test-value',
            reference: 'test-value',
            duration_s: 1,
            outputs: { synced_video: 'test-value' },
            error: { code: 'test-value', message: 'test-value', retryable: true },
            created_at: '2024-01-01T00:00:00.000Z',
            completed_at: '2024-01-01T00:00:00.000Z',
            expires_at: '2024-01-01T00:00:00.000Z',
          }),
          {
            status: 202,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LipsyncClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      videoFile: new ArrayBuffer(0),
      videoUrl: 'test-value',
      audioFile: new ArrayBuffer(0),
      audioUrl: 'test-value',
      modelId: 'eleven_lipsync_v1',
      reference: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('video_file')).toBeInstanceOf(Blob);
    expect(formData.get('video_url')).toBe(String('test-value'));
    expect(formData.get('audio_file')).toBeInstanceOf(Blob);
    expect(formData.get('audio_url')).toBe(String('test-value'));
    expect(formData.get('reference')).toBe(String('test-value'));
    expect(result).toEqual({
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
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

    const service = new LipsyncClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        videoFile: new ArrayBuffer(0),
        videoUrl: 'test-value',
        audioFile: new ArrayBuffer(0),
        audioUrl: 'test-value',
        modelId: 'eleven_lipsync_v1',
        reference: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        videoFile: new ArrayBuffer(0),
        videoUrl: 'test-value',
        audioFile: new ArrayBuffer(0),
        audioUrl: 'test-value',
        modelId: 'eleven_lipsync_v1',
        reference: 'test-value',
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
            lipsync_id: 'test-value',
            status: 'preparing',
            model_id: 'test-value',
            reference: 'test-value',
            duration_s: 1,
            outputs: { synced_video: 'test-value' },
            error: { code: 'test-value', message: 'test-value', retryable: true },
            created_at: '2024-01-01T00:00:00.000Z',
            completed_at: '2024-01-01T00:00:00.000Z',
            expires_at: '2024-01-01T00:00:00.000Z',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LipsyncClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      lipsyncId: 'test-value',
      status: 'preparing',
      modelId: 'test-value',
      reference: 'test-value',
      durationS: 1,
      outputs: { syncedVideo: 'test-value' },
      error: { code: 'test-value', message: 'test-value', retryable: true },
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      completedAt: new Date('2024-01-01T00:00:00.000Z'),
      expiresAt: new Date('2024-01-01T00:00:00.000Z'),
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

    const service = new LipsyncClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(null, { status: 204 });
      }),
    );

    const service = new LipsyncClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new LipsyncClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
