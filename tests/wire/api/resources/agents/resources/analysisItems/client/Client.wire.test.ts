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
import { AnalysisItemsClient } from '../../../../../../../../src/api/resources/agents/resources/analysisItems/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('AnalysisItemsClient (wire)', () => {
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
            analysis_items: [
              {
                id: 'test-value',
                definition: {
                  name: 'test-value',
                  conversation_goal_prompt: 'test-value',
                  use_knowledge_base: true,
                  kind: 'evaluation',
                },
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                current_version_id: 'test-value',
                legacy_source_id: 'test-value',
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      search: 'test-value',
      pageSize: 1,
      kind: 'evaluation',
      analysisItemIds: [],
      createdByUserId: 'test-value',
      sortDirection: 'asc',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('kind')).toBe('evaluation');
    // 'analysis_item_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('analysis_item_ids')).toBe(false);
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      analysisItems: [
        {
          id: 'test-value',
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          currentVersionId: 'test-value',
          legacySourceId: 'test-value',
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        search: 'test-value',
        pageSize: 1,
        kind: 'evaluation',
        analysisItemIds: [],
        createdByUserId: 'test-value',
        sortDirection: 'asc',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        search: 'test-value',
        pageSize: 1,
        kind: 'evaluation',
        analysisItemIds: [],
        createdByUserId: 'test-value',
        sortDirection: 'asc',
        cursor: 'test-value',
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
            id: 'test-value',
            definition: {
              name: 'test-value',
              conversation_goal_prompt: 'test-value',
              use_knowledge_base: true,
              kind: 'evaluation',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            current_version_id: 'test-value',
            legacy_source_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
      kind: 'evaluation',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversation_goal_prompt: 'test-value',
      use_knowledge_base: true,
      scoring: { mode: 'binary' },
      kind: 'evaluation',
    });
    expect(result).toEqual({
      id: 'test-value',
      definition: {
        name: 'test-value',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        kind: 'evaluation',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      currentVersionId: 'test-value',
      legacySourceId: 'test-value',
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        name: 'test-value',
        source: 'user',
        llm: 'gpt-4o-mini',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        scoring: { mode: 'binary' },
        kind: 'evaluation',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        name: 'test-value',
        source: 'user',
        llm: 'gpt-4o-mini',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        scoring: { mode: 'binary' },
        kind: 'evaluation',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateAttachments sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            results: [
              {
                status: 'success',
                data: {
                  agent_id: 'test-value',
                  branch_id: 'test-value',
                  action: 'attach',
                  changed: true,
                },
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateAttachments('test-value', {
      source: 'user',
      attach: [{ agentId: 'test-value', branchId: 'test-value' }],
      detach: [{ agentId: 'test-value', branchId: 'test-value' }],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      source: 'user',
      attach: [{ agent_id: 'test-value', branch_id: 'test-value' }],
      detach: [{ agent_id: 'test-value', branch_id: 'test-value' }],
    });
    expect(result).toEqual({
      results: [
        {
          status: 'success',
          data: { agentId: 'test-value', branchId: 'test-value', action: 'attach', changed: true },
        },
      ],
    });
  });

  it('updateAttachments decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateAttachments('test-value', {
        source: 'user',
        attach: [{ agentId: 'test-value', branchId: 'test-value' }],
        detach: [{ agentId: 'test-value', branchId: 'test-value' }],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateAttachments('test-value', {
        source: 'user',
        attach: [{ agentId: 'test-value', branchId: 'test-value' }],
        detach: [{ agentId: 'test-value', branchId: 'test-value' }],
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
            definition: {
              name: 'test-value',
              conversation_goal_prompt: 'test-value',
              use_knowledge_base: true,
              kind: 'evaluation',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            current_version_id: 'test-value',
            legacy_source_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      definition: {
        name: 'test-value',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        kind: 'evaluation',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      currentVersionId: 'test-value',
      legacySourceId: 'test-value',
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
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
            id: 'test-value',
            definition: {
              name: 'test-value',
              conversation_goal_prompt: 'test-value',
              use_knowledge_base: true,
              kind: 'evaluation',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            current_version_id: 'test-value',
            legacy_source_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
      kind: 'evaluation',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversation_goal_prompt: 'test-value',
      use_knowledge_base: true,
      scoring: { mode: 'binary' },
      kind: 'evaluation',
    });
    expect(result).toEqual({
      id: 'test-value',
      definition: {
        name: 'test-value',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        kind: 'evaluation',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      currentVersionId: 'test-value',
      legacySourceId: 'test-value',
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        name: 'test-value',
        source: 'user',
        llm: 'gpt-4o-mini',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        scoring: { mode: 'binary' },
        kind: 'evaluation',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        name: 'test-value',
        source: 'user',
        llm: 'gpt-4o-mini',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        scoring: { mode: 'binary' },
        kind: 'evaluation',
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
        return new Response(JSON.stringify({}), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.delete('test-value', { force: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('force')).toBe('true');
    expect(result).toEqual({});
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', { force: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', { force: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('listVersions sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            versions: [
              {
                id: 'test-value',
                version_number: 1,
                created_at_unix_secs: 1,
                definition: {
                  name: 'test-value',
                  conversation_goal_prompt: 'test-value',
                  use_knowledge_base: true,
                  kind: 'evaluation',
                },
              },
            ],
            current_version_id: 'test-value',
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.listVersions('test-value', { pageSize: 1, cursor: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      versions: [
        {
          id: 'test-value',
          versionNumber: 1,
          createdAtUnixSecs: 1,
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
        },
      ],
      currentVersionId: 'test-value',
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('listVersions decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.listVersions('test-value', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.listVersions('test-value', { pageSize: 1, cursor: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('copy sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            definition: {
              name: 'test-value',
              conversation_goal_prompt: 'test-value',
              use_knowledge_base: true,
              kind: 'evaluation',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            created_at_unix_secs: 1,
            updated_at_unix_secs: 1,
            current_version_id: 'test-value',
            legacy_source_id: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);
    const result = await service.copy('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      definition: {
        name: 'test-value',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        kind: 'evaluation',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      currentVersionId: 'test-value',
      legacySourceId: 'test-value',
    });
  });

  it('copy decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new AnalysisItemsClient({ baseUrl } as BaseClientOptions);

    await expect(service.copy('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.copy('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
