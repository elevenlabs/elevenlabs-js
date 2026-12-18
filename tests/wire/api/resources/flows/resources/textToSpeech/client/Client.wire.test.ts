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
import { TextToSpeechClient } from '../../../../../../../../src/api/resources/flows/resources/textToSpeech/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TextToSpeechClient (wire)', () => {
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
            generations: [
              {
                id: 'test-value',
                status: 'completed',
                content_url: 'test-value',
                content_mime_type: 'test-value',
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

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      status: 'pending',
      modelId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('status')).toBe('pending');
    expect(parsedUrl.searchParams.get('model_id')).toBe('test-value');
    expect(result).toEqual({
      generations: [
        {
          id: 'test-value',
          status: 'completed',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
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

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ cursor: 'test-value', pageSize: 1, status: 'pending', modelId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ cursor: 'test-value', pageSize: 1, status: 'pending', modelId: 'test-value' }),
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
        return new Response(JSON.stringify({ id: 'test-value', status: 'pending' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      outputFormat: 'mp3_22050_32',
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      modelId: 'eleven_flash_v2_5',
      languageCode: 'test-value',
      voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      webhook: { type: 'all' },
      text: 'test-value',
      voice: 'test-value',
      output_format: 'mp3_22050_32',
      pronunciation_dictionary_locators: [
        { pronunciation_dictionary_id: 'test-value', version_id: 'test-value' },
      ],
      model_id: 'eleven_flash_v2_5',
      language_code: 'test-value',
      voice_settings: { stability: 0, similarity_boost: 0, speed: 0.7 },
    });
    expect(result).toEqual({ id: 'test-value', status: 'pending' });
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

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        webhook: { type: 'all' },
        text: 'test-value',
        voice: 'test-value',
        outputFormat: 'mp3_22050_32',
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
        modelId: 'eleven_flash_v2_5',
        languageCode: 'test-value',
        voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        webhook: { type: 'all' },
        text: 'test-value',
        voice: 'test-value',
        outputFormat: 'mp3_22050_32',
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
        modelId: 'eleven_flash_v2_5',
        languageCode: 'test-value',
        voiceSettings: { stability: 0, similarityBoost: 0, speed: 0.7 },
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
            id: 'test-value',
            status: 'completed',
            content_url: 'test-value',
            content_mime_type: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      status: 'completed',
      contentUrl: 'test-value',
      contentMimeType: 'test-value',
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

    const service = new TextToSpeechClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
