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
import { ToolsClient } from '../../../../../../../../src/api/resources/agents/resources/tools/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ToolsClient (wire)', () => {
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
            tools: [
              {
                id: 'test-value',
                tool_config: {
                  name: 'test-value',
                  description: 'test-value',
                  response_timeout_secs: 5,
                  disable_interruptions: true,
                  force_pre_tool_speech: true,
                  api_schema: { url: 'test-value', auth_resolved_params: ['test-value'] },
                  follow_redirects: true,
                  follow_redirects_allowed_domains: ['test-value'],
                  type: 'webhook',
                },
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                usage_stats: { total_calls: 1, avg_latency_secs: 1 },
                response_mocks: [{ mock_result: 'test-value', is_error: true }],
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      search: 'test-value',
      pageSize: 1,
      showOnlyOwnedDocuments: true,
      createdByUserId: 'test-value',
      types: [],
      sortDirection: 'asc',
      sortBy: 'name',
      usedByAgentId: 'test-value',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('show_only_owned_documents')).toBe('true');
    expect(parsedUrl.searchParams.get('created_by_user_id')).toBe('test-value');
    // 'types' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('types')).toBe(false);
    expect(parsedUrl.searchParams.get('sort_direction')).toBe('asc');
    expect(parsedUrl.searchParams.get('sort_by')).toBe('name');
    expect(parsedUrl.searchParams.get('used_by_agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      tools: [
        {
          id: 'test-value',
          toolConfig: {
            name: 'test-value',
            description: 'test-value',
            responseTimeoutSecs: 5,
            disableInterruptions: true,
            forcePreToolSpeech: true,
            apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
            followRedirects: true,
            followRedirectsAllowedDomains: ['test-value'],
            type: 'webhook',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          usageStats: { totalCalls: 1, avgLatencySecs: 1 },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        search: 'test-value',
        pageSize: 1,
        showOnlyOwnedDocuments: true,
        createdByUserId: 'test-value',
        types: [],
        sortDirection: 'asc',
        sortBy: 'name',
        usedByAgentId: 'test-value',
        cursor: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        search: 'test-value',
        pageSize: 1,
        showOnlyOwnedDocuments: true,
        createdByUserId: 'test-value',
        types: [],
        sortDirection: 'asc',
        sortBy: 'name',
        usedByAgentId: 'test-value',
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
            tool_config: {
              name: 'test-value',
              description: 'test-value',
              response_timeout_secs: 5,
              disable_interruptions: true,
              force_pre_tool_speech: true,
              api_schema: { url: 'test-value', auth_resolved_params: ['test-value'] },
              follow_redirects: true,
              follow_redirects_allowed_domains: ['test-value'],
              type: 'webhook',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            usage_stats: { total_calls: 1, avg_latency_secs: 1 },
            response_mocks: [
              {
                parameter_conditions: [
                  { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
                ],
                mock_result: 'test-value',
                is_error: true,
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
    const result = await service.create({
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      tool_config: {
        name: 'test-value',
        description: 'test-value',
        response_timeout_secs: 5,
        disable_interruptions: true,
        force_pre_tool_speech: true,
        api_schema: { url: 'test-value', auth_resolved_params: ['test-value'] },
        follow_redirects: true,
        follow_redirects_allowed_domains: ['test-value'],
        type: 'webhook',
      },
      response_mocks: [
        {
          parameter_conditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mock_result: 'test-value',
          is_error: true,
        },
      ],
    });
    expect(result).toEqual({
      id: 'test-value',
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      usageStats: { totalCalls: 1, avgLatencySecs: 1 },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.create({
        toolConfig: {
          name: 'test-value',
          description: 'test-value',
          responseTimeoutSecs: 5,
          disableInterruptions: true,
          forcePreToolSpeech: true,
          apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
          followRedirects: true,
          followRedirectsAllowedDomains: ['test-value'],
          type: 'webhook',
        },
        responseMocks: [
          {
            parameterConditions: [
              { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
            ],
            mockResult: 'test-value',
            isError: true,
          },
        ],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.create({
        toolConfig: {
          name: 'test-value',
          description: 'test-value',
          responseTimeoutSecs: 5,
          disableInterruptions: true,
          forcePreToolSpeech: true,
          apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
          followRedirects: true,
          followRedirectsAllowedDomains: ['test-value'],
          type: 'webhook',
        },
        responseMocks: [
          {
            parameterConditions: [
              { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
            ],
            mockResult: 'test-value',
            isError: true,
          },
        ],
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
            tool_config: {
              name: 'test-value',
              description: 'test-value',
              response_timeout_secs: 5,
              disable_interruptions: true,
              force_pre_tool_speech: true,
              api_schema: { url: 'test-value', auth_resolved_params: ['test-value'] },
              follow_redirects: true,
              follow_redirects_allowed_domains: ['test-value'],
              type: 'webhook',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            usage_stats: { total_calls: 1, avg_latency_secs: 1 },
            response_mocks: [
              {
                parameter_conditions: [
                  { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
                ],
                mock_result: 'test-value',
                is_error: true,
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { environment: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(result).toEqual({
      id: 'test-value',
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      usageStats: { totalCalls: 1, avgLatencySecs: 1 },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { environment: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { environment: 'test-value' })).rejects.toMatchObject({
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
            tool_config: {
              name: 'test-value',
              description: 'test-value',
              response_timeout_secs: 5,
              disable_interruptions: true,
              force_pre_tool_speech: true,
              api_schema: { url: 'test-value', auth_resolved_params: ['test-value'] },
              follow_redirects: true,
              follow_redirects_allowed_domains: ['test-value'],
              type: 'webhook',
            },
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            usage_stats: { total_calls: 1, avg_latency_secs: 1 },
            response_mocks: [
              {
                parameter_conditions: [
                  { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
                ],
                mock_result: 'test-value',
                is_error: true,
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
    const result = await service.update('test-value', {
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      tool_config: {
        name: 'test-value',
        description: 'test-value',
        response_timeout_secs: 5,
        disable_interruptions: true,
        force_pre_tool_speech: true,
        api_schema: { url: 'test-value', auth_resolved_params: ['test-value'] },
        follow_redirects: true,
        follow_redirects_allowed_domains: ['test-value'],
        type: 'webhook',
      },
      response_mocks: [
        {
          parameter_conditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mock_result: 'test-value',
          is_error: true,
        },
      ],
    });
    expect(result).toEqual({
      id: 'test-value',
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      usageStats: { totalCalls: 1, avgLatencySecs: 1 },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.update('test-value', {
        toolConfig: {
          name: 'test-value',
          description: 'test-value',
          responseTimeoutSecs: 5,
          disableInterruptions: true,
          forcePreToolSpeech: true,
          apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
          followRedirects: true,
          followRedirectsAllowedDomains: ['test-value'],
          type: 'webhook',
        },
        responseMocks: [
          {
            parameterConditions: [
              { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
            ],
            mockResult: 'test-value',
            isError: true,
          },
        ],
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.update('test-value', {
        toolConfig: {
          name: 'test-value',
          description: 'test-value',
          responseTimeoutSecs: 5,
          disableInterruptions: true,
          forcePreToolSpeech: true,
          apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
          followRedirects: true,
          followRedirectsAllowedDomains: ['test-value'],
          type: 'webhook',
        },
        responseMocks: [
          {
            parameterConditions: [
              { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
            ],
            mockResult: 'test-value',
            isError: true,
          },
        ],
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);

    await expect(service.delete('test-value', { force: true })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.delete('test-value', { force: true })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getDependentAgents sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agents: [
              {
                referenced_resource_ids: ['test-value'],
                id: 'test-value',
                name: 'test-value',
                created_at_unix_secs: 1,
                access_level: 'admin',
                type: 'available',
              },
            ],
            branches: [
              {
                agent_id: 'test-value',
                agent_name: 'test-value',
                branch_id: 'test-value',
                branch_name: 'test-value',
                is_main: true,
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
    const result = await service.getDependentAgents('test-value', {
      cursor: 'test-value',
      pageSize: 1,
      includeBranches: true,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('include_branches')).toBe('true');
    expect(result).toEqual({
      agents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      branches: [
        {
          agentId: 'test-value',
          agentName: 'test-value',
          branchId: 'test-value',
          branchName: 'test-value',
          isMain: true,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('getDependentAgents decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.getDependentAgents('test-value', {
        cursor: 'test-value',
        pageSize: 1,
        includeBranches: true,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.getDependentAgents('test-value', {
        cursor: 'test-value',
        pageSize: 1,
        includeBranches: true,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
