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
import { CrawlJobsClient } from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('CrawlJobsClient (wire)', () => {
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
            crawl_jobs: [
              {
                type: 'discovery',
                seed_url: 'test-value',
                pattern: 'test-value',
                exclude_patterns: ['test-value'],
                max_pages: 1,
                auto_discover: true,
                status: 'queued',
                pages_identified: 1,
                pages_scraped: 1,
                pages_skipped: 1,
                pages_failed: 1,
                root_folder_id: 'test-value',
                updated_at: 1,
                id: 'test-value',
                created_at: 1,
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

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({ includeJobIds: [], pageSize: 1, cursor: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    // 'include_job_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('include_job_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      crawlJobs: [
        {
          type: 'discovery',
          seedUrl: 'test-value',
          pattern: 'test-value',
          excludePatterns: ['test-value'],
          maxPages: 1,
          autoDiscover: true,
          status: 'queued',
          pagesIdentified: 1,
          pagesScraped: 1,
          pagesSkipped: 1,
          pagesFailed: 1,
          rootFolderId: 'test-value',
          updatedAt: 1,
          id: 'test-value',
          createdAt: 1,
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

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ includeJobIds: [], pageSize: 1, cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ includeJobIds: [], pageSize: 1, cursor: 'test-value' }),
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
            type: 'discovery',
            root_folder_id: 'test-value',
            status: 'test-value',
            created_at: 1,
            folder_path: [{ id: 'test-value' }],
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      url: 'test-value',
      max_depth: 1,
      max_pages: 1,
      pattern: 'test-value',
      exclude_patterns: ['test-value'],
      sitemap_urls: ['test-value'],
      parent_folder_id: 'test-value',
      enable_auto_sync: true,
      auto_remove: true,
      auto_discover: true,
      minimum_frequency_days: 1,
    });
    expect(result).toEqual({
      id: 'test-value',
      type: 'discovery',
      rootFolderId: 'test-value',
      status: 'test-value',
      createdAt: 1,
      folderPath: [{ id: 'test-value' }],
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

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        url: 'test-value',
        maxDepth: 1,
        maxPages: 1,
        pattern: 'test-value',
        excludePatterns: ['test-value'],
        sitemapUrls: ['test-value'],
        parentFolderId: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        autoDiscover: true,
        minimumFrequencyDays: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        url: 'test-value',
        maxDepth: 1,
        maxPages: 1,
        pattern: 'test-value',
        excludePatterns: ['test-value'],
        sitemapUrls: ['test-value'],
        parentFolderId: 'test-value',
        enableAutoSync: true,
        autoRemove: true,
        autoDiscover: true,
        minimumFrequencyDays: 1,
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
            type: 'discovery',
            seed_url: 'test-value',
            pattern: 'test-value',
            exclude_patterns: ['test-value'],
            max_pages: 1,
            auto_discover: true,
            status: 'queued',
            pages_identified: 1,
            pages_scraped: 1,
            pages_skipped: 1,
            pages_failed: 1,
            root_folder_id: 'test-value',
            updated_at: 1,
            id: 'test-value',
            created_at: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      maxPages: 1,
      autoDiscover: true,
      status: 'queued',
      pagesIdentified: 1,
      pagesScraped: 1,
      pagesSkipped: 1,
      pagesFailed: 1,
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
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

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('cancel sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);
    const result = await service.cancel('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('cancel decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new CrawlJobsClient({ baseUrl } as BaseClientOptions);

    await expect(service.cancel('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.cancel('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
