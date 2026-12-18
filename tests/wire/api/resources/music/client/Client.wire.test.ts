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
import { MusicClient } from '../../../../../../src/api/resources/music/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('MusicClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('upload sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            song_id: 'test-value',
            composition_plan: {
              positive_global_styles: ['test-value'],
              negative_global_styles: ['test-value'],
              sections: [
                {
                  section_name: 'test-value',
                  positive_local_styles: ['test-value'],
                  negative_local_styles: ['test-value'],
                  duration_ms: 3000,
                  lines: ['test-value'],
                },
              ],
            },
            words_timestamps: [{ word: 'test-value', start_ms: 1, end_ms: 1 }],
            waveform_visual: [1],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new MusicClient({ baseUrl } as BaseClientOptions);
    const result = await service.upload({
      file: new ArrayBuffer(0),
      extractCompositionPlan: true,
      withTimestamps: true,
      withWaveformVisual: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('with_timestamps')).toBe(String(true));
    expect(formData.get('with_waveform_visual')).toBe(String(true));
    expect(result).toEqual({
      songId: 'test-value',
      compositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
      waveformVisual: [1],
    });
  });

  it('upload decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new MusicClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.upload({
        file: new ArrayBuffer(0),
        extractCompositionPlan: true,
        withTimestamps: true,
        withWaveformVisual: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.upload({
        file: new ArrayBuffer(0),
        extractCompositionPlan: true,
        withTimestamps: true,
        withWaveformVisual: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
