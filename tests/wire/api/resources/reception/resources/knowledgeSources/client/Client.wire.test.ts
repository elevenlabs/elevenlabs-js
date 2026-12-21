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
import { KnowledgeSourcesClient } from '../../../../../../../../src/api/resources/reception/resources/knowledgeSources/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('KnowledgeSourcesClient (wire)', () => {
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
          JSON.stringify([
            {
              source_type: 'file',
              source_url: 'test-value',
              last_scraped_at_unix: 1,
              original_filename: 'test-value',
              content_type: 'test-value',
              file_size_bytes: 1,
              status: 'processing',
              error_message: 'test-value',
              failure_reason: 'blocked_url',
              crawl_entire_site: true,
              scraped_pages_count: 1,
              content_preview: 'test-value',
              processing_started_at_unix: 1,
              id: 'test-value',
              created_at_unix: 1,
              updated_at_unix: 1,
            },
          ]),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual([
      {
        sourceType: 'file',
        sourceUrl: 'test-value',
        lastScrapedAtUnix: 1,
        originalFilename: 'test-value',
        contentType: 'test-value',
        fileSizeBytes: 1,
        status: 'processing',
        errorMessage: 'test-value',
        failureReason: 'blocked_url',
        crawlEntireSite: true,
        scrapedPagesCount: 1,
        contentPreview: 'test-value',
        processingStartedAtUnix: 1,
        id: 'test-value',
        createdAtUnix: 1,
        updatedAtUnix: 1,
      },
    ]);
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

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);

    await expect(service.list({ xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list({ xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('upload sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            source_type: 'file',
            source_url: 'test-value',
            last_scraped_at_unix: 1,
            original_filename: 'test-value',
            content_type: 'test-value',
            file_size_bytes: 1,
            status: 'processing',
            error_message: 'test-value',
            failure_reason: 'blocked_url',
            crawl_entire_site: true,
            scraped_pages_count: 1,
            content_preview: 'test-value',
            processing_started_at_unix: 1,
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.upload({
      ...{ file: new ArrayBuffer(0) },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(init.body).toBeInstanceOf(FormData);
    const formData = init.body as FormData;
    expect(formData.get('file')).toBeInstanceOf(Blob);
    expect(result).toEqual({
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.upload({ ...{ file: new ArrayBuffer(0) }, xiWorkspaceId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.upload({ ...{ file: new ArrayBuffer(0) }, xiWorkspaceId: 'test-value' }),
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
            source_type: 'file',
            source_url: 'test-value',
            last_scraped_at_unix: 1,
            original_filename: 'test-value',
            content_type: 'test-value',
            file_size_bytes: 1,
            status: 'processing',
            error_message: 'test-value',
            failure_reason: 'blocked_url',
            crawl_entire_site: true,
            scraped_pages_count: 1,
            content_preview: 'test-value',
            processing_started_at_unix: 1,
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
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

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('delete sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ key: 'test-value' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({ key: 'test-value' });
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

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.delete('test-value', { xiWorkspaceId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('addUrl sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            source_type: 'file',
            source_url: 'test-value',
            last_scraped_at_unix: 1,
            original_filename: 'test-value',
            content_type: 'test-value',
            file_size_bytes: 1,
            status: 'processing',
            error_message: 'test-value',
            failure_reason: 'blocked_url',
            crawl_entire_site: true,
            scraped_pages_count: 1,
            content_preview: 'test-value',
            processing_started_at_unix: 1,
            id: 'test-value',
            created_at_unix: 1,
            updated_at_unix: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);
    const result = await service.addUrl({
      ...{ url: 'test-value', crawlEntireSite: true },
      xiWorkspaceId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ url: 'test-value', crawl_entire_site: true });
    expect(result).toEqual({
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    });
  });

  it('addUrl decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new KnowledgeSourcesClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.addUrl({
        ...{ url: 'test-value', crawlEntireSite: true },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.addUrl({
        ...{ url: 'test-value', crawlEntireSite: true },
        xiWorkspaceId: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
