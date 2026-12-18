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
import { HistoryClient } from '../../../../../../src/api/resources/history/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('HistoryClient (wire)', () => {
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
            history: [
              {
                history_item_id: 'test-value',
                request_id: 'test-value',
                voice_id: 'test-value',
                model_id: 'test-value',
                voice_name: 'test-value',
                voice_category: 'premade',
                text: 'test-value',
                date_unix: 1,
                character_count_change_from: 1,
                character_count_change_to: 1,
                content_type: 'test-value',
                state: {},
                settings: { key: {} },
                share_link_id: 'test-value',
                source: 'TTS',
                alignments: {
                  alignment: {
                    characters: ['test-value'],
                    character_start_times_seconds: [1],
                    character_end_times_seconds: [1],
                  },
                  normalized_alignment: {
                    characters: ['test-value'],
                    character_start_times_seconds: [1],
                    character_end_times_seconds: [1],
                  },
                },
                dialogue: [
                  { text: 'test-value', voice_id: 'test-value', voice_name: 'test-value' },
                ],
                output_format: 'test-value',
              },
            ],
            last_history_item_id: 'test-value',
            has_more: true,
            scanned_until: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new HistoryClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 1,
      startAfterHistoryItemId: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
      dateBeforeUnix: 1,
      dateAfterUnix: 1,
      sortDirection: 'asc',
      search: 'test-value',
      source: 'TTS',
      sources: [],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('start_after_history_item_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('voice_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('model_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('date_before_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('date_after_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('source')).toBe('TTS');
    // 'sources' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('sources')).toBe(false);
    expect(result).toEqual({
      history: [
        {
          historyItemId: 'test-value',
          requestId: 'test-value',
          voiceId: 'test-value',
          modelId: 'test-value',
          voiceName: 'test-value',
          voiceCategory: 'premade',
          text: 'test-value',
          dateUnix: 1,
          characterCountChangeFrom: 1,
          characterCountChangeTo: 1,
          contentType: 'test-value',
          state: {},
          settings: { key: {} },
          shareLinkId: 'test-value',
          source: 'TTS',
          alignments: {
            alignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
            normalizedAlignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
          },
          dialogue: [{ text: 'test-value', voiceId: 'test-value', voiceName: 'test-value' }],
          outputFormat: 'test-value',
        },
      ],
      lastHistoryItemId: 'test-value',
      hasMore: true,
      scannedUntil: 1,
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

    const service = new HistoryClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 1,
        startAfterHistoryItemId: 'test-value',
        voiceId: 'test-value',
        modelId: 'test-value',
        dateBeforeUnix: 1,
        dateAfterUnix: 1,
        sortDirection: 'asc',
        search: 'test-value',
        source: 'TTS',
        sources: [],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 1,
        startAfterHistoryItemId: 'test-value',
        voiceId: 'test-value',
        modelId: 'test-value',
        dateBeforeUnix: 1,
        dateAfterUnix: 1,
        sortDirection: 'asc',
        search: 'test-value',
        source: 'TTS',
        sources: [],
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
            history_item_id: 'test-value',
            request_id: 'test-value',
            voice_id: 'test-value',
            model_id: 'test-value',
            voice_name: 'test-value',
            voice_category: 'premade',
            text: 'test-value',
            date_unix: 1,
            character_count_change_from: 1,
            character_count_change_to: 1,
            content_type: 'test-value',
            state: {},
            settings: { key: {} },
            share_link_id: 'test-value',
            source: 'TTS',
            alignments: {
              alignment: {
                characters: ['test-value'],
                character_start_times_seconds: [1],
                character_end_times_seconds: [1],
              },
              normalized_alignment: {
                characters: ['test-value'],
                character_start_times_seconds: [1],
                character_end_times_seconds: [1],
              },
            },
            dialogue: [{ text: 'test-value', voice_id: 'test-value', voice_name: 'test-value' }],
            output_format: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new HistoryClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      historyItemId: 'test-value',
      requestId: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
      voiceName: 'test-value',
      voiceCategory: 'premade',
      text: 'test-value',
      dateUnix: 1,
      characterCountChangeFrom: 1,
      characterCountChangeTo: 1,
      contentType: 'test-value',
      state: {},
      settings: { key: {} },
      shareLinkId: 'test-value',
      source: 'TTS',
      alignments: {
        alignment: {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
        normalizedAlignment: {
          characters: ['test-value'],
          characterStartTimesSeconds: [1],
          characterEndTimesSeconds: [1],
        },
      },
      dialogue: [{ text: 'test-value', voiceId: 'test-value', voiceName: 'test-value' }],
      outputFormat: 'test-value',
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

    const service = new HistoryClient({ baseUrl } as BaseClientOptions);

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

    const service = new HistoryClient({ baseUrl } as BaseClientOptions);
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

    const service = new HistoryClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.delete('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
