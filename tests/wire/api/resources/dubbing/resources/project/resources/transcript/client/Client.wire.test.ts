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
import { TranscriptClient } from '../../../../../../../../../../src/api/resources/dubbing/resources/project/resources/transcript/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TranscriptClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            language: 'test-value',
            segments: [
              {
                id: 'test-value',
                text: 'test-value',
                speaker_id: 'test-value',
                start_s: 1,
                end_s: 1,
                external_id: 'test-value',
              },
            ],
            revision: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      language: 'test-value',
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 1,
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

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateSegment sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            segment: {
              id: 'test-value',
              text: 'test-value',
              speaker_id: 'test-value',
              start_s: 1,
              end_s: 1,
              external_id: 'test-value',
            },
            revision: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateSegment('test-value', 'test-value', {
      text: 'test-value',
      speakerId: 'test-value',
      startS: 1,
      endS: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      text: 'test-value',
      speaker_id: 'test-value',
      start_s: 1,
      end_s: 1,
    });
    expect(result).toEqual({
      segment: {
        id: 'test-value',
        text: 'test-value',
        speakerId: 'test-value',
        startS: 1,
        endS: 1,
        externalId: 'test-value',
      },
      revision: 1,
    });
  });

  it('updateSegment decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateSegment('test-value', 'test-value', {
        text: 'test-value',
        speakerId: 'test-value',
        startS: 1,
        endS: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateSegment('test-value', 'test-value', {
        text: 'test-value',
        speakerId: 'test-value',
        startS: 1,
        endS: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('deleteSegment sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ revision: 1 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);
    const result = await service.deleteSegment('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ revision: 1 });
  });

  it('deleteSegment decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);

    await expect(service.deleteSegment('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.deleteSegment('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateSegments sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            segments: [
              {
                id: 'test-value',
                text: 'test-value',
                speaker_id: 'test-value',
                start_s: 1,
                end_s: 1,
                external_id: 'test-value',
              },
            ],
            revision: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateSegments('test-value', {
      segments: { key: { text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 } },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      segments: { key: { text: 'test-value', speaker_id: 'test-value', start_s: 1, end_s: 1 } },
    });
    expect(result).toEqual({
      segments: [
        {
          id: 'test-value',
          text: 'test-value',
          speakerId: 'test-value',
          startS: 1,
          endS: 1,
          externalId: 'test-value',
        },
      ],
      revision: 1,
    });
  });

  it('updateSegments decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateSegments('test-value', {
        segments: { key: { text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 } },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateSegments('test-value', {
        segments: { key: { text: 'test-value', speakerId: 'test-value', startS: 1, endS: 1 } },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createSegment sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            segment: {
              id: 'test-value',
              text: 'test-value',
              speaker_id: 'test-value',
              start_s: 1,
              end_s: 1,
              external_id: 'test-value',
            },
            revision: 1,
          }),
          {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);
    const result = await service.createSegment('test-value', {
      text: 'test-value',
      speakerId: 'test-value',
      startS: 1,
      endS: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      text: 'test-value',
      speaker_id: 'test-value',
      start_s: 1,
      end_s: 1,
    });
    expect(result).toEqual({
      segment: {
        id: 'test-value',
        text: 'test-value',
        speakerId: 'test-value',
        startS: 1,
        endS: 1,
        externalId: 'test-value',
      },
      revision: 1,
    });
  });

  it('createSegment decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new TranscriptClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createSegment('test-value', {
        text: 'test-value',
        speakerId: 'test-value',
        startS: 1,
        endS: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createSegment('test-value', {
        text: 'test-value',
        speakerId: 'test-value',
        startS: 1,
        endS: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
