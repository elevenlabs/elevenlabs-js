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
import { LanguageClient } from '../../../../../../../../../../src/api/resources/dubbing/resources/project/resources/language/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('LanguageClient (wire)', () => {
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
            languages: [
              {
                language_id: 'test-value',
                project_id: 'test-value',
                target_language: 'test-value',
                status: 'queued',
                model_id: 'test-value',
                voice_settings: { cloning_strength: 0 },
                outputs: { lossless_audio: 'test-value', subtitles: 'test-value' },
                revision: 1,
                output_revision: 1,
                error: { code: 'test-value', message: 'test-value', retryable: true },
                warnings: [
                  {
                    type: 'voices_not_permitted',
                    speaker_ids: ['test-value'],
                    message: 'test-value',
                  },
                ],
                created_at: '2024-01-01T00:00:00.000Z',
                updated_at: '2024-01-01T00:00:00.000Z',
              },
            ],
            next_cursor: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      cursor: 'test-value',
      pageSize: 1,
      status: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('status')).toBe('test-value');
    expect(result).toEqual({
      languages: [
        {
          languageId: 'test-value',
          projectId: 'test-value',
          targetLanguage: 'test-value',
          status: 'queued',
          modelId: 'test-value',
          voiceSettings: { cloningStrength: 0 },
          outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
          revision: 1,
          outputRevision: 1,
          error: { code: 'test-value', message: 'test-value', retryable: true },
          warnings: [
            { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
          ],
          createdAt: new Date('2024-01-01T00:00:00.000Z'),
          updatedAt: new Date('2024-01-01T00:00:00.000Z'),
        },
      ],
      nextCursor: 'test-value',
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

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', { cursor: 'test-value', pageSize: 1, status: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', { cursor: 'test-value', pageSize: 1, status: 'test-value' }),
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
          JSON.stringify({
            language_id: 'test-value',
            project_id: 'test-value',
            target_language: 'test-value',
            status: 'queued',
            model_id: 'test-value',
            voice_settings: { cloning_strength: 0 },
            outputs: { lossless_audio: 'test-value', subtitles: 'test-value' },
            revision: 1,
            output_revision: 1,
            error: { code: 'test-value', message: 'test-value', retryable: true },
            warnings: [
              { type: 'voices_not_permitted', speaker_ids: ['test-value'], message: 'test-value' },
            ],
            created_at: '2024-01-01T00:00:00.000Z',
            updated_at: '2024-01-01T00:00:00.000Z',
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      targetLanguage: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      translations: { key: 'test-value' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      target_language: 'test-value',
      voice_settings: { cloning_strength: 0 },
      translations: { key: 'test-value' },
    });
    expect(result).toEqual({
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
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

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        targetLanguage: 'test-value',
        voiceSettings: { cloningStrength: 0 },
        translations: { key: 'test-value' },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        targetLanguage: 'test-value',
        voiceSettings: { cloningStrength: 0 },
        translations: { key: 'test-value' },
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
            language_id: 'test-value',
            project_id: 'test-value',
            target_language: 'test-value',
            status: 'queued',
            model_id: 'test-value',
            voice_settings: { cloning_strength: 0 },
            outputs: { lossless_audio: 'test-value', subtitles: 'test-value' },
            revision: 1,
            output_revision: 1,
            error: { code: 'test-value', message: 'test-value', retryable: true },
            warnings: [
              { type: 'voices_not_permitted', speaker_ids: ['test-value'], message: 'test-value' },
            ],
            created_at: '2024-01-01T00:00:00.000Z',
            updated_at: '2024-01-01T00:00:00.000Z',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      languageId: 'test-value',
      projectId: 'test-value',
      targetLanguage: 'test-value',
      status: 'queued',
      modelId: 'test-value',
      voiceSettings: { cloningStrength: 0 },
      outputs: { losslessAudio: 'test-value', subtitles: 'test-value' },
      revision: 1,
      outputRevision: 1,
      error: { code: 'test-value', message: 'test-value', retryable: true },
      warnings: [
        { type: 'voices_not_permitted', speakerIds: ['test-value'], message: 'test-value' },
      ],
      createdAt: new Date('2024-01-01T00:00:00.000Z'),
      updatedAt: new Date('2024-01-01T00:00:00.000Z'),
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      language_id: 'lang_1001kwkyxp0je6ktn4knsfrasx5s',
      project_id: 'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
      target_language: 'es',
      status: 'completed',
      model_id: 'dubbing_v2',
      outputs: {
        lossless_audio:
          'https://storage.googleapis.com/eleven-dubbing/proj_1601kwkyxp0hfzvtmyxwqxx6mcy3/lang_1001kwkyxp0je6ktn4knsfrasx5s/output.flac?X-Goog-Signature=...',
        subtitles:
          'https://storage.googleapis.com/eleven-dubbing/proj_1601kwkyxp0hfzvtmyxwqxx6mcy3/lang_1001kwkyxp0je6ktn4knsfrasx5s/subtitles.vtt?X-Goog-Signature=...',
      },
      revision: 3,
      output_revision: 3,
      warnings: [],
      created_at: '2026-07-03T10:16:00Z',
      updated_at: '2026-07-03T10:20:45Z',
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

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
      body: {
        language_id: 'lang_1001kwkyxp0je6ktn4knsfrasx5s',
        project_id: 'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
        target_language: 'es',
        status: 'completed',
        model_id: 'dubbing_v2',
        outputs: {
          lossless_audio:
            'https://storage.googleapis.com/eleven-dubbing/proj_1601kwkyxp0hfzvtmyxwqxx6mcy3/lang_1001kwkyxp0je6ktn4knsfrasx5s/output.flac?X-Goog-Signature=...',
          subtitles:
            'https://storage.googleapis.com/eleven-dubbing/proj_1601kwkyxp0hfzvtmyxwqxx6mcy3/lang_1001kwkyxp0je6ktn4knsfrasx5s/subtitles.vtt?X-Goog-Signature=...',
        },
        revision: 3,
        output_revision: 3,
        warnings: [],
        created_at: '2026-07-03T10:16:00Z',
        updated_at: '2026-07-03T10:20:45Z',
      },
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

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);
    await service.delete('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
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

    const service = new LanguageClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
