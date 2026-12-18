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
import { SamplesClient } from '../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/samples/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SamplesClient (wire)', () => {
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
          JSON.stringify([
            {
              sample_id: 'test-value',
              file_name: 'test-value',
              mime_type: 'test-value',
              size_bytes: 1,
              hash: 'test-value',
              duration_secs: 1,
              remove_background_noise: true,
              has_isolated_audio: true,
              has_isolated_audio_preview: true,
              speaker_separation: {
                voice_id: 'test-value',
                sample_id: 'test-value',
                status: 'not_started',
                speakers: { key: { speaker_id: 'test-value', duration_secs: 1 } },
                selected_speaker_ids: ['test-value'],
              },
              trim_start: 1,
              trim_end: 1,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new SamplesClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      files: [new ArrayBuffer(0)],
      removeBackgroundNoise: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.getAll('files')).toHaveLength(1);
    expect(formData.getAll('files')[0]).toBeInstanceOf(Blob);
    expect(formData.get('remove_background_noise')).toBe(String(true));
    expect(result).toEqual([
      {
        sampleId: 'test-value',
        fileName: 'test-value',
        mimeType: 'test-value',
        sizeBytes: 1,
        hash: 'test-value',
        durationSecs: 1,
        removeBackgroundNoise: true,
        hasIsolatedAudio: true,
        hasIsolatedAudioPreview: true,
        speakerSeparation: {
          voiceId: 'test-value',
          sampleId: 'test-value',
          status: 'not_started',
          speakers: { key: { speakerId: 'test-value', durationSecs: 1 } },
          selectedSpeakerIds: ['test-value'],
        },
        trimStart: 1,
        trimEnd: 1,
      },
    ]);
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

    const service = new SamplesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', { files: [new ArrayBuffer(0)], removeBackgroundNoise: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', { files: [new ArrayBuffer(0)], removeBackgroundNoise: true }),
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
        return new Response(JSON.stringify({ voice_id: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new SamplesClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', {
      removeBackgroundNoise: true,
      selectedSpeakerIds: ['test-value'],
      trimStartTime: 1,
      trimEndTime: 1,
      fileName: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      remove_background_noise: true,
      selected_speaker_ids: ['test-value'],
      trim_start_time: 1,
      trim_end_time: 1,
      file_name: 'test-value',
    });
    expect(result).toEqual({ voiceId: 'test-value' });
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

    const service = new SamplesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', {
        removeBackgroundNoise: true,
        selectedSpeakerIds: ['test-value'],
        trimStartTime: 1,
        trimEndTime: 1,
        fileName: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', {
        removeBackgroundNoise: true,
        selectedSpeakerIds: ['test-value'],
        trimStartTime: 1,
        trimEndTime: 1,
        fileName: 'test-value',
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

    const service = new SamplesClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new SamplesClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
