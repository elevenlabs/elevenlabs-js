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
import { KnowledgeBaseClient } from '../../../../../../../../src/api/resources/agents/resources/knowledgeBase/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('KnowledgeBaseClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('size sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ number_of_pages: 1 }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);
    const result = await service.size('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({ numberOfPages: 1 });
  });

  it('size decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);

    await expect(service.size('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.size('test-value')).rejects.toMatchObject({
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
            documents: [
              {
                id: 'test-value',
                name: 'test-value',
                metadata: { created_at_unix_secs: 1, last_updated_at_unix_secs: 1, size_bytes: 1 },
                supported_usages: ['prompt'],
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                folder_parent_id: 'test-value',
                dependent_agents: [
                  {
                    referenced_resource_ids: ['test-value'],
                    id: 'test-value',
                    name: 'test-value',
                    created_at_unix_secs: 1,
                    access_level: 'admin',
                    type: 'available',
                  },
                ],
                type: 'url',
                url: 'test-value',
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      pageSize: 1,
      search: 'test-value',
      showOnlyOwnedDocuments: true,
      createdByUserId: 'test-value',
      types: [],
      parentFolderId: 'test-value',
      ancestorFolderId: 'test-value',
      foldersFirst: true,
      sortDirection: 'asc',
      sortBy: 'name',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('show_only_owned_documents')).toBe('true');
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    // 'types' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('types')).toBe(false);
    expect(parsedUrl.searchParams.get('parent_folder_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('ancestor_folder_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('folders_first')).toBe('true');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('name');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      documents: [
        {
          id: 'test-value',
          name: 'test-value',
          metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
          supportedUsages: ['prompt'],
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          folderParentId: 'test-value',
          dependentAgents: [
            {
              referencedResourceIds: ['test-value'],
              id: 'test-value',
              name: 'test-value',
              createdAtUnixSecs: 1,
              accessLevel: 'admin',
              type: 'available',
            },
          ],
          type: 'url',
          url: 'test-value',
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        pageSize: 1,
        search: 'test-value',
        showOnlyOwnedDocuments: true,
        createdByUserId: 'test-value',
        types: [],
        parentFolderId: 'test-value',
        ancestorFolderId: 'test-value',
        foldersFirst: true,
        sortDirection: 'asc',
        sortBy: 'name',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        pageSize: 1,
        search: 'test-value',
        showOnlyOwnedDocuments: true,
        createdByUserId: 'test-value',
        types: [],
        parentFolderId: 'test-value',
        ancestorFolderId: 'test-value',
        foldersFirst: true,
        sortDirection: 'asc',
        sortBy: 'name',
        cursor: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getOrCreateRagIndexes sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            key: {
              status: 'success',
              data: {
                id: 'test-value',
                model: 'e5_mistral_7b_instruct',
                status: 'new',
                progress_percentage: 1,
                document_model_index_usage: { used_bytes: 1 },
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);
    const result = await service.getOrCreateRagIndexes({
      items: [{ documentId: 'test-value', createIfMissing: true, model: 'e5_mistral_7b_instruct' }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      items: [
        { document_id: 'test-value', create_if_missing: true, model: 'e5_mistral_7b_instruct' },
      ],
    });
    expect(result).toEqual({
      key: {
        status: 'success',
        data: {
          id: 'test-value',
          model: 'e5_mistral_7b_instruct',
          status: 'new',
          progressPercentage: 1,
          documentModelIndexUsage: { usedBytes: 1 },
        },
      },
    });
  });

  it('getOrCreateRagIndexes decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getOrCreateRagIndexes({
        items: [
          { documentId: 'test-value', createIfMissing: true, model: 'e5_mistral_7b_instruct' },
        ],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getOrCreateRagIndexes({
        items: [
          { documentId: 'test-value', createIfMissing: true, model: 'e5_mistral_7b_instruct' },
        ],
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('search sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            results: [
              {
                document: {
                  id: 'test-value',
                  name: 'test-value',
                  metadata: {
                    created_at_unix_secs: 1,
                    last_updated_at_unix_secs: 1,
                    size_bytes: 1,
                  },
                  supported_usages: ['prompt'],
                  access_info: {
                    is_creator: true,
                    creator_name: 'test-value',
                    creator_email: 'test-value',
                    role: 'admin',
                  },
                  folder_parent_id: 'test-value',
                  dependent_agents: [
                    {
                      referenced_resource_ids: ['test-value'],
                      id: 'test-value',
                      name: 'test-value',
                      created_at_unix_secs: 1,
                      access_level: 'admin',
                      type: 'available',
                    },
                  ],
                  type: 'url',
                  url: 'test-value',
                },
                search_snippet: [{ value: 'test-value', is_hit: true }],
                score: 1,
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);
    const result = await service.search({
      query: 'test-value',
      pageSize: 1,
      types: [],
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('query')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    // 'types' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('types')).toBe(false);
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      results: [
        {
          document: {
            id: 'test-value',
            name: 'test-value',
            metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
            supportedUsages: ['prompt'],
            accessInfo: {
              isCreator: true,
              creatorName: 'test-value',
              creatorEmail: 'test-value',
              role: 'admin',
            },
            folderParentId: 'test-value',
            dependentAgents: [
              {
                referencedResourceIds: ['test-value'],
                id: 'test-value',
                name: 'test-value',
                createdAtUnixSecs: 1,
                accessLevel: 'admin',
                type: 'available',
              },
            ],
            type: 'url',
            url: 'test-value',
          },
          searchSnippet: [{ value: 'test-value', isHit: true }],
          score: 1,
        },
      ],
      nextCursor: 'test-value',
    });
  });

  it('search decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new KnowledgeBaseClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.search({ query: 'test-value', pageSize: 1, types: [], cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.search({ query: 'test-value', pageSize: 1, types: [], cursor: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
