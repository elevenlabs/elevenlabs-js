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
import { RunsClient } from '../../../../../../../../../../src/api/resources/flows/resources/templates/resources/runs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('RunsClient (wire)', () => {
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
            runs: [
              {
                id: 'test-value',
                template_id: 'test-value',
                version_id: 'test-value',
                status: 'pending',
                outputs: {
                  key: {
                    id: 'test-value',
                    status: 'pending',
                    error_message: 'test-value',
                    content_url: 'test-value',
                    content_mime_type: 'test-value',
                    type: 'image',
                  },
                },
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

    const service = new RunsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', {
      cursor: 'test-value',
      pageSize: 1,
      versionId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('version_id')).toBe('test-value');
    expect(result).toEqual({
      runs: [
        {
          id: 'test-value',
          templateId: 'test-value',
          versionId: 'test-value',
          status: 'pending',
          outputs: {
            key: {
              id: 'test-value',
              status: 'pending',
              errorMessage: 'test-value',
              contentUrl: 'test-value',
              contentMimeType: 'test-value',
              type: 'image',
            },
          },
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

    const service = new RunsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list('test-value', { cursor: 'test-value', pageSize: 1, versionId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list('test-value', { cursor: 'test-value', pageSize: 1, versionId: 'test-value' }),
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
            id: 'test-value',
            template_id: 'test-value',
            version_id: 'test-value',
            status: 'pending',
            outputs: {
              key: {
                id: 'test-value',
                status: 'pending',
                error_message: 'test-value',
                content_url: 'test-value',
                content_mime_type: 'test-value',
                type: 'image',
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

    const service = new RunsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create('test-value', {
      inputs: { key: 'test-value' },
      versionId: 'test-value',
      webhook: { type: 'all' },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      inputs: { key: 'test-value' },
      version_id: 'test-value',
      webhook: { type: 'all' },
    });
    expect(result).toEqual({
      id: 'test-value',
      templateId: 'test-value',
      versionId: 'test-value',
      status: 'pending',
      outputs: {
        key: {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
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

    const service = new RunsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create('test-value', {
        inputs: { key: 'test-value' },
        versionId: 'test-value',
        webhook: { type: 'all' },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create('test-value', {
        inputs: { key: 'test-value' },
        versionId: 'test-value',
        webhook: { type: 'all' },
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
            template_id: 'test-value',
            version_id: 'test-value',
            status: 'pending',
            outputs: {
              key: {
                id: 'test-value',
                status: 'pending',
                error_message: 'test-value',
                content_url: 'test-value',
                content_mime_type: 'test-value',
                type: 'image',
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

    const service = new RunsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      templateId: 'test-value',
      versionId: 'test-value',
      status: 'pending',
      outputs: {
        key: {
          id: 'test-value',
          status: 'pending',
          errorMessage: 'test-value',
          contentUrl: 'test-value',
          contentMimeType: 'test-value',
          type: 'image',
        },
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

    const service = new RunsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
