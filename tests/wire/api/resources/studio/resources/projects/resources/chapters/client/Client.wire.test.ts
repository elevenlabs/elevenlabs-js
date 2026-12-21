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
import { ChaptersClient } from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/chapters/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ChaptersClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('convert sends the real wire request and decodes the response', async () => {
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);
    const result = await service.convert('test-value', 'test-value', { regenerateOutdated: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('regenerate_outdated')).toBe('true');
    expect(result).toEqual({ status: 'test-value' });
  });

  it('convert decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.convert('test-value', 'test-value', { regenerateOutdated: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.convert('test-value', 'test-value', { regenerateOutdated: true }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('list sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            chapters: [
              {
                chapter_id: 'test-value',
                name: 'test-value',
                last_conversion_date_unix: 1,
                conversion_progress: 1,
                can_be_downloaded: true,
                state: 'default',
                has_video: true,
                has_visual_content: true,
                voice_ids: ['test-value'],
                statistics: {
                  characters_unconverted: 1,
                  characters_converted: 1,
                  paragraphs_converted: 1,
                  paragraphs_unconverted: 1,
                  credits_needed_to_convert: 1,
                },
                last_conversion_error: 'test-value',
              },
            ],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      chapters: [
        {
          chapterId: 'test-value',
          name: 'test-value',
          lastConversionDateUnix: 1,
          conversionProgress: 1,
          canBeDownloaded: true,
          state: 'default',
          hasVideo: true,
          hasVisualContent: true,
          voiceIds: ['test-value'],
          statistics: {
            charactersUnconverted: 1,
            charactersConverted: 1,
            paragraphsConverted: 1,
            paragraphsUnconverted: 1,
            creditsNeededToConvert: 1,
          },
          lastConversionError: 'test-value',
        },
      ],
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);

    await expect(service.list('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.list('test-value')).rejects.toMatchObject({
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
            chapter: {
              chapter_id: 'test-value',
              name: 'test-value',
              last_conversion_date_unix: 1,
              conversion_progress: 1,
              can_be_downloaded: true,
              state: 'default',
              has_video: true,
              has_visual_content: true,
              voice_ids: ['test-value'],
              statistics: {
                characters_unconverted: 1,
                characters_converted: 1,
                paragraphs_converted: 1,
                paragraphs_unconverted: 1,
                credits_needed_to_convert: 1,
              },
              last_conversion_error: 'test-value',
              content: {
                blocks: [
                  {
                    block_id: 'test-value',
                    nodes: [
                      {
                        project_voice_ref_id: 'test-value',
                        text: 'test-value',
                        voice_id: 'test-value',
                        type: 'tts_node',
                      },
                    ],
                  },
                ],
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      name: 'test-value',
      fromUrl: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ name: 'test-value', from_url: 'test-value' });
    expect(result).toEqual({
      chapter: {
        chapterId: 'test-value',
        name: 'test-value',
        lastConversionDateUnix: 1,
        conversionProgress: 1,
        canBeDownloaded: true,
        state: 'default',
        hasVideo: true,
        hasVisualContent: true,
        voiceIds: ['test-value'],
        statistics: {
          charactersUnconverted: 1,
          charactersConverted: 1,
          paragraphsConverted: 1,
          paragraphsUnconverted: 1,
          creditsNeededToConvert: 1,
        },
        lastConversionError: 'test-value',
        content: {
          blocks: [
            {
              blockId: 'test-value',
              nodes: [
                {
                  projectVoiceRefId: 'test-value',
                  text: 'test-value',
                  voiceId: 'test-value',
                  type: 'tts_node',
                },
              ],
            },
          ],
        },
      },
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', { name: 'test-value', fromUrl: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', { name: 'test-value', fromUrl: 'test-value' }),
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
            chapter_id: 'test-value',
            name: 'test-value',
            last_conversion_date_unix: 1,
            conversion_progress: 1,
            can_be_downloaded: true,
            state: 'default',
            has_video: true,
            has_visual_content: true,
            voice_ids: ['test-value'],
            statistics: {
              characters_unconverted: 1,
              characters_converted: 1,
              paragraphs_converted: 1,
              paragraphs_unconverted: 1,
              credits_needed_to_convert: 1,
              voice_statistics: [
                {
                  project_voice_ref_id: 'test-value',
                  characters_unconverted: 1,
                  characters_converted: 1,
                  credits_needed_to_convert: 1,
                  voice_id: 'test-value',
                },
              ],
            },
            last_conversion_error: 'test-value',
            content: {
              blocks: [
                {
                  block_id: 'test-value',
                  nodes: [
                    {
                      project_voice_ref_id: 'test-value',
                      text: 'test-value',
                      voice_id: 'test-value',
                      type: 'tts_node',
                    },
                  ],
                },
              ],
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('update sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            chapter: {
              chapter_id: 'test-value',
              name: 'test-value',
              last_conversion_date_unix: 1,
              conversion_progress: 1,
              can_be_downloaded: true,
              state: 'default',
              has_video: true,
              has_visual_content: true,
              voice_ids: ['test-value'],
              statistics: {
                characters_unconverted: 1,
                characters_converted: 1,
                paragraphs_converted: 1,
                paragraphs_unconverted: 1,
                credits_needed_to_convert: 1,
              },
              last_conversion_error: 'test-value',
              content: {
                blocks: [
                  {
                    block_id: 'test-value',
                    nodes: [
                      {
                        project_voice_ref_id: 'test-value',
                        text: 'test-value',
                        voice_id: 'test-value',
                        type: 'tts_node',
                      },
                    ],
                  },
                ],
              },
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', 'test-value', {
      name: 'test-value',
      content: {
        blocks: [
          {
            nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
            blockId: 'test-value',
          },
        ],
      },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      content: {
        blocks: [
          {
            nodes: [{ type: 'tts_node', text: 'test-value', voice_id: 'test-value' }],
            block_id: 'test-value',
          },
        ],
      },
    });
    expect(result).toEqual({
      chapter: {
        chapterId: 'test-value',
        name: 'test-value',
        lastConversionDateUnix: 1,
        conversionProgress: 1,
        canBeDownloaded: true,
        state: 'default',
        hasVideo: true,
        hasVisualContent: true,
        voiceIds: ['test-value'],
        statistics: {
          charactersUnconverted: 1,
          charactersConverted: 1,
          paragraphsConverted: 1,
          paragraphsUnconverted: 1,
          creditsNeededToConvert: 1,
        },
        lastConversionError: 'test-value',
        content: {
          blocks: [
            {
              blockId: 'test-value',
              nodes: [
                {
                  projectVoiceRefId: 'test-value',
                  text: 'test-value',
                  voiceId: 'test-value',
                  type: 'tts_node',
                },
              ],
            },
          ],
        },
      },
    });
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', 'test-value', {
        name: 'test-value',
        content: {
          blocks: [
            {
              nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
              blockId: 'test-value',
            },
          ],
        },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', 'test-value', {
        name: 'test-value',
        content: {
          blocks: [
            {
              nodes: [{ type: 'tts_node', text: 'test-value', voiceId: 'test-value' }],
              blockId: 'test-value',
            },
          ],
        },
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);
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

    const service = new ChaptersClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
