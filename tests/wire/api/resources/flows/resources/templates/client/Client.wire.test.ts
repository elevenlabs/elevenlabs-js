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
import { TemplatesClient } from '../../../../../../../../src/api/resources/flows/resources/templates/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TemplatesClient (wire)', () => {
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
            templates: [
              {
                id: 'test-value',
                name: 'test-value',
                description: 'test-value',
                versions: [
                  {
                    version_id: 'test-value',
                    published_at_unix: 1,
                    is_latest: true,
                    inputs: [
                      {
                        id: 'test-value',
                        content_schema: {
                          title: 'test-value',
                          description: 'test-value',
                          enum: ['test-value'],
                          type: 'string',
                        },
                      },
                    ],
                    outputs: [
                      {
                        id: 'test-value',
                        content_schema: {
                          title: 'test-value',
                          description: 'test-value',
                          enum: ['test-value'],
                          type: 'string',
                        },
                      },
                    ],
                  },
                ],
                has_more_versions: true,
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

    const service = new TemplatesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      cursor: 'test-value',
      pageSize: 1,
      versionsPerTemplate: 1,
      search: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('versions_per_template')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(result).toEqual({
      templates: [
        {
          id: 'test-value',
          name: 'test-value',
          description: 'test-value',
          versions: [
            {
              versionId: 'test-value',
              publishedAtUnix: 1,
              isLatest: true,
              inputs: [
                {
                  id: 'test-value',
                  contentSchema: {
                    title: 'test-value',
                    description: 'test-value',
                    enum: ['test-value'],
                    type: 'string',
                  },
                },
              ],
              outputs: [
                {
                  id: 'test-value',
                  contentSchema: {
                    title: 'test-value',
                    description: 'test-value',
                    enum: ['test-value'],
                    type: 'string',
                  },
                },
              ],
            },
          ],
          hasMoreVersions: true,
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

    const service = new TemplatesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        versionsPerTemplate: 1,
        search: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        cursor: 'test-value',
        pageSize: 1,
        versionsPerTemplate: 1,
        search: 'test-value',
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
            name: 'test-value',
            description: 'test-value',
            versions: [
              {
                version_id: 'test-value',
                published_at_unix: 1,
                is_latest: true,
                inputs: [
                  {
                    id: 'test-value',
                    content_schema: {
                      title: 'test-value',
                      description: 'test-value',
                      enum: ['test-value'],
                      type: 'string',
                    },
                  },
                ],
                outputs: [
                  {
                    id: 'test-value',
                    content_schema: {
                      title: 'test-value',
                      description: 'test-value',
                      enum: ['test-value'],
                      type: 'string',
                    },
                  },
                ],
              },
            ],
            has_more_versions: true,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TemplatesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { versionsPerTemplate: 1 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('versions_per_template')).toBe('1');
    expect(result).toEqual({
      id: 'test-value',
      name: 'test-value',
      description: 'test-value',
      versions: [
        {
          versionId: 'test-value',
          publishedAtUnix: 1,
          isLatest: true,
          inputs: [
            {
              id: 'test-value',
              contentSchema: {
                title: 'test-value',
                description: 'test-value',
                enum: ['test-value'],
                type: 'string',
              },
            },
          ],
          outputs: [
            {
              id: 'test-value',
              contentSchema: {
                title: 'test-value',
                description: 'test-value',
                enum: ['test-value'],
                type: 'string',
              },
            },
          ],
        },
      ],
      hasMoreVersions: true,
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

    const service = new TemplatesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { versionsPerTemplate: 1 })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { versionsPerTemplate: 1 })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
