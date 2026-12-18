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
import { DubbingClient } from '../../../../../../src/api/resources/dubbing/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('DubbingClient (wire)', () => {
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
            dubs: [
              {
                dubbing_id: 'test-value',
                name: 'test-value',
                status: 'test-value',
                source_language: 'test-value',
                target_languages: ['test-value'],
                editable: true,
                created_at: '2024-01-01T00:00:00.000Z',
                media_metadata: { content_type: 'test-value', duration: 1 },
                error: 'test-value',
              },
            ],
            next_cursor: 'test-value',
            has_more: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      dubbingStatus: 'dubbing',
      dubbingStatuses: [],
      dubbingModels: [],
      targetLanguageCodes: [],
      creationSources: [],
      filterByCreator: 'personal',
      orderBy: 'created_at',
      orderDirection: 'DESCENDING',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('dubbing_status')).toBe('dubbing');
    // 'dubbing_statuses' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('dubbing_statuses')).toBe(false);
    // 'dubbing_models' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('dubbing_models')).toBe(false);
    // 'target_language_codes' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('target_language_codes')).toBe(false);
    // 'creation_sources' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('creation_sources')).toBe(false);
    expect(parsedUrl.searchParams.get('filter_by_creator')).toBe('personal');
    expect(parsedUrl.searchParams.get('order_by')).toBe('created_at');
    expect(parsedUrl.searchParams.get('order_direction')).toBe('DESCENDING');
    expect(result).toEqual({
      dubs: [
        {
          dubbingId: 'test-value',
          name: 'test-value',
          status: 'test-value',
          sourceLanguage: 'test-value',
          targetLanguages: ['test-value'],
          editable: true,
          createdAt: new Date('2024-01-01T00:00:00.000Z'),
          mediaMetadata: { contentType: 'test-value', duration: 1 },
          error: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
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

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        dubbingStatus: 'dubbing',
        dubbingStatuses: [],
        dubbingModels: [],
        targetLanguageCodes: [],
        creationSources: [],
        filterByCreator: 'personal',
        orderBy: 'created_at',
        orderDirection: 'DESCENDING',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        dubbingStatus: 'dubbing',
        dubbingStatuses: [],
        dubbingModels: [],
        targetLanguageCodes: [],
        creationSources: [],
        filterByCreator: 'personal',
        orderBy: 'created_at',
        orderDirection: 'DESCENDING',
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
        return new Response(
          JSON.stringify({ dubbing_id: 'test-value', expected_duration_sec: 1 }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      file: new ArrayBuffer(0),
      csvFile: new ArrayBuffer(0),
      foregroundAudioFile: new ArrayBuffer(0),
      backgroundAudioFile: new ArrayBuffer(0),
      name: 'test-value',
      sourceUrl: 'test-value',
      sourceLang: 'test-value',
      targetLang: 'test-value',
      targetAccent: 'test-value',
      numSpeakers: 1,
      watermark: true,
      startTime: 1,
      endTime: 1,
      highestResolution: true,
      dropBackgroundAudio: true,
      useProfanityFilter: true,
      dubbingStudio: true,
      disableVoiceCloning: true,
      mode: 'automatic',
      csvFps: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('csv_file')).toBeInstanceOf(Blob);
    expect(formData.get('foreground_audio_file')).toBeInstanceOf(Blob);
    expect(formData.get('background_audio_file')).toBeInstanceOf(Blob);
    expect(formData.get('name')).toBe(String('test-value'));
    expect(formData.get('source_url')).toBe(String('test-value'));
    expect(formData.get('source_lang')).toBe(String('test-value'));
    expect(formData.get('target_lang')).toBe(String('test-value'));
    expect(formData.get('target_accent')).toBe(String('test-value'));
    expect(formData.get('num_speakers')).toBe(String(1));
    expect(formData.get('watermark')).toBe(String(true));
    expect(formData.get('start_time')).toBe(String(1));
    expect(formData.get('end_time')).toBe(String(1));
    expect(formData.get('highest_resolution')).toBe(String(true));
    expect(formData.get('drop_background_audio')).toBe(String(true));
    expect(formData.get('use_profanity_filter')).toBe(String(true));
    expect(formData.get('dubbing_studio')).toBe(String(true));
    expect(formData.get('disable_voice_cloning')).toBe(String(true));
    expect(formData.get('csv_fps')).toBe(String(1));
    expect(result).toEqual({ dubbingId: 'test-value', expectedDurationSec: 1 });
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

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        file: new ArrayBuffer(0),
        csvFile: new ArrayBuffer(0),
        foregroundAudioFile: new ArrayBuffer(0),
        backgroundAudioFile: new ArrayBuffer(0),
        name: 'test-value',
        sourceUrl: 'test-value',
        sourceLang: 'test-value',
        targetLang: 'test-value',
        targetAccent: 'test-value',
        numSpeakers: 1,
        watermark: true,
        startTime: 1,
        endTime: 1,
        highestResolution: true,
        dropBackgroundAudio: true,
        useProfanityFilter: true,
        dubbingStudio: true,
        disableVoiceCloning: true,
        mode: 'automatic',
        csvFps: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        file: new ArrayBuffer(0),
        csvFile: new ArrayBuffer(0),
        foregroundAudioFile: new ArrayBuffer(0),
        backgroundAudioFile: new ArrayBuffer(0),
        name: 'test-value',
        sourceUrl: 'test-value',
        sourceLang: 'test-value',
        targetLang: 'test-value',
        targetAccent: 'test-value',
        numSpeakers: 1,
        watermark: true,
        startTime: 1,
        endTime: 1,
        highestResolution: true,
        dropBackgroundAudio: true,
        useProfanityFilter: true,
        dubbingStudio: true,
        disableVoiceCloning: true,
        mode: 'automatic',
        csvFps: 1,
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
            dubbing_id: 'test-value',
            name: 'test-value',
            status: 'test-value',
            source_language: 'test-value',
            target_languages: ['test-value'],
            editable: true,
            created_at: '2024-01-01T00:00:00.000Z',
            media_metadata: { content_type: 'test-value', duration: 1 },
            error: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      dubbingId: 'test-value',
      name: 'test-value',
      status: 'test-value',
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      editable: true,
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      mediaMetadata: { contentType: 'test-value', duration: 1 },
      error: 'test-value',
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

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);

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
        return new Response(JSON.stringify({ status: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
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

    const service = new DubbingClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
