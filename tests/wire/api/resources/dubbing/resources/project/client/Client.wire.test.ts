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
import { ProjectClient } from '../../../../../../../../src/api/resources/dubbing/resources/project/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ProjectClient (wire)', () => {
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
            projects: [
              {
                project_id: 'test-value',
                status: 'queued',
                reference: 'test-value',
                source_language: 'test-value',
                model_id: 'test-value',
                media: {
                  filename: 'test-value',
                  duration_s: 1,
                  has_video: true,
                  mime_type: 'test-value',
                },
                language_ids: ['test-value'],
                webhook_ids: ['test-value'],
                revision: 1,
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      status: 'test-value',
      sortDirection: 'ASCENDING',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('status')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('ASCENDING');
    expect(result).toEqual({
      projects: [
        {
          projectId: 'test-value',
          status: 'queued',
          reference: 'test-value',
          sourceLanguage: 'test-value',
          modelId: 'test-value',
          media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
          languageIds: ['test-value'],
          webhookIds: ['test-value'],
          revision: 1,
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        status: 'test-value',
        sortDirection: 'ASCENDING',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        status: 'test-value',
        sortDirection: 'ASCENDING',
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
          JSON.stringify({
            project_id: 'test-value',
            status: 'queued',
            reference: 'test-value',
            source_language: 'test-value',
            model_id: 'test-value',
            media: {
              filename: 'test-value',
              duration_s: 1,
              has_video: true,
              mime_type: 'test-value',
            },
            language_ids: ['test-value'],
            webhook_ids: ['test-value'],
            revision: 1,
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      file: new ArrayBuffer(0),
      sourceUrl: 'test-value',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'dubbing_v1',
      keyterms: ['test-value'],
      webhookIds: ['test-value'],
      targetLanguage: 'test-value',
      priority: 0,
      transcript: new ArrayBuffer(0),
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(formData.get('source_url')).toBe(String('test-value'));
    expect(formData.get('reference')).toBe(String('test-value'));
    expect(formData.get('source_language')).toBe(String('test-value'));
    expect(formData.get('target_language')).toBe(String('test-value'));
    expect(formData.get('priority')).toBe(String(0));
    expect(formData.get('transcript')).toBeInstanceOf(Blob);
    expect(result).toEqual({
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        file: new ArrayBuffer(0),
        sourceUrl: 'test-value',
        reference: 'test-value',
        sourceLanguage: 'test-value',
        modelId: 'dubbing_v1',
        keyterms: ['test-value'],
        webhookIds: ['test-value'],
        targetLanguage: 'test-value',
        priority: 0,
        transcript: new ArrayBuffer(0),
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        file: new ArrayBuffer(0),
        sourceUrl: 'test-value',
        reference: 'test-value',
        sourceLanguage: 'test-value',
        modelId: 'dubbing_v1',
        keyterms: ['test-value'],
        webhookIds: ['test-value'],
        targetLanguage: 'test-value',
        priority: 0,
        transcript: new ArrayBuffer(0),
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
            project_id: 'test-value',
            status: 'queued',
            reference: 'test-value',
            source_language: 'test-value',
            model_id: 'test-value',
            media: {
              filename: 'test-value',
              duration_s: 1,
              has_video: true,
              mime_type: 'test-value',
            },
            language_ids: ['test-value'],
            webhook_ids: ['test-value'],
            revision: 1,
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      projectId: 'test-value',
      status: 'queued',
      reference: 'test-value',
      sourceLanguage: 'test-value',
      modelId: 'test-value',
      media: { filename: 'test-value', durationS: 1, hasVideo: true, mimeType: 'test-value' },
      languageIds: ['test-value'],
      webhookIds: ['test-value'],
      revision: 1,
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
      project_id: 'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
      status: 'ready',
      reference: 'Q3 marketing video',
      source_language: 'en',
      model_id: 'dubbing_v2',
      media: { filename: 'promo.mp4', duration_s: 42.5, has_video: true, mime_type: 'video/mp4' },
      language_ids: ['lang_1001kwkyxp0je6ktn4knsfrasx5s'],
      webhook_ids: [],
      revision: 3,
      warnings: [
        {
          type: 'voices_not_permitted',
          speaker_ids: ['speaker_1'],
          message:
            'Voice cloning was not permitted for speaker speaker_1, so a replacement voice was used.',
        },
      ],
      created_at: '2026-07-03T10:15:30Z',
      updated_at: '2026-07-03T10:17:12Z',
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: {
        project_id: 'proj_1601kwkyxp0hfzvtmyxwqxx6mcy3',
        status: 'ready',
        reference: 'Q3 marketing video',
        source_language: 'en',
        model_id: 'dubbing_v2',
        media: { filename: 'promo.mp4', duration_s: 42.5, has_video: true, mime_type: 'video/mp4' },
        language_ids: ['lang_1001kwkyxp0je6ktn4knsfrasx5s'],
        webhook_ids: [],
        revision: 3,
        warnings: [
          {
            type: 'voices_not_permitted',
            speaker_ids: ['speaker_1'],
            message:
              'Voice cloning was not permitted for speaker speaker_1, so a replacement voice was used.',
          },
        ],
        created_at: '2026-07-03T10:15:30Z',
        updated_at: '2026-07-03T10:17:12Z',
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);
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

    const service = new ProjectClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
