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
import { RealtimeClient } from '../../../../../../../../src/api/resources/agents/resources/realtime/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('RealtimeClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('listConversationGroups sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            conversation_groups: [
              {
                id: 'test-value',
                title: 'test-value',
                description: 'test-value',
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                sharing: { people_count: 1, shared_with_everyone: true },
                created_at_unix_secs: 1,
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.listConversationGroups({
      pageSize: 1,
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('search')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(result).toEqual({
      conversationGroups: [
        {
          id: 'test-value',
          title: 'test-value',
          description: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          sharing: { peopleCount: 1, sharedWithEveryone: true },
          createdAtUnixSecs: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    });
  });

  it('listConversationGroups decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.listConversationGroups({ pageSize: 1, search: 'test-value', cursor: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.listConversationGroups({ pageSize: 1, search: 'test-value', cursor: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createConversationGroup sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            title: 'test-value',
            description: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            sharing: { people_count: 1, shared_with_everyone: true, everyone_role: 'admin' },
            created_at_unix_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.createConversationGroup({
      title: 'test-value',
      description: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      title: 'test-value',
      description: 'test-value',
    });
    expect(result).toEqual({
      id: 'test-value',
      title: 'test-value',
      description: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      sharing: { peopleCount: 1, sharedWithEveryone: true, everyoneRole: 'admin' },
      createdAtUnixSecs: 1,
    });
  });

  it('createConversationGroup decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createConversationGroup({ title: 'test-value', description: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createConversationGroup({ title: 'test-value', description: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('getConversationGroup sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            title: 'test-value',
            description: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            sharing: { people_count: 1, shared_with_everyone: true, everyone_role: 'admin' },
            created_at_unix_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.getConversationGroup('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      id: 'test-value',
      title: 'test-value',
      description: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      sharing: { peopleCount: 1, sharedWithEveryone: true, everyoneRole: 'admin' },
      createdAtUnixSecs: 1,
    });
  });

  it('getConversationGroup decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(service.getConversationGroup('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.getConversationGroup('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('updateConversationGroup sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            id: 'test-value',
            title: 'test-value',
            description: 'test-value',
            access_info: {
              is_creator: true,
              creator_name: 'test-value',
              creator_email: 'test-value',
              role: 'admin',
              anonymous_access_level_override: 'admin',
              access_source: 'creator',
            },
            sharing: { people_count: 1, shared_with_everyone: true, everyone_role: 'admin' },
            created_at_unix_secs: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.updateConversationGroup('test-value', {
      title: 'test-value',
      description: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PATCH');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      title: 'test-value',
      description: 'test-value',
    });
    expect(result).toEqual({
      id: 'test-value',
      title: 'test-value',
      description: 'test-value',
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      sharing: { peopleCount: 1, sharedWithEveryone: true, everyoneRole: 'admin' },
      createdAtUnixSecs: 1,
    });
  });

  it('updateConversationGroup decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.updateConversationGroup('test-value', {
        title: 'test-value',
        description: 'test-value',
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.updateConversationGroup('test-value', {
        title: 'test-value',
        description: 'test-value',
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('deleteConversationGroup sends the real wire request and decodes the response', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.deleteConversationGroup('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('deleteConversationGroup decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(service.deleteConversationGroup('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.deleteConversationGroup('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('setConversationGroup sends the real wire request and decodes the response', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.setConversationGroup('test-value', {
      conversationGroupId: 'test-value',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('PUT');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ conversation_group_id: 'test-value' });
    expect(result).toEqual({});
  });

  it('setConversationGroup decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.setConversationGroup('test-value', { conversationGroupId: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.setConversationGroup('test-value', { conversationGroupId: 'test-value' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('clearConversationGroup sends the real wire request and decodes the response', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.clearConversationGroup('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({});
  });

  it('clearConversationGroup decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(service.clearConversationGroup('test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.clearConversationGroup('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('createClientSecret sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            value: 'test-value',
            expires_at: 1,
            session: {
              type: 'realtime',
              model: 'eleven_realtime_v1_mini',
              instructions: 'test-value',
              output_modalities: ['test-value'],
              audio: {},
              tools: [
                {
                  name: 'test-value',
                  description: 'test-value',
                  parameters: { key: {} },
                  response_timeout_secs: 1,
                  type: 'function',
                },
              ],
              tool_choice: 'test-value',
              temperature: 1,
              max_response_output_tokens: 1,
              max_duration_seconds: 60,
              tracing: 'auto',
            },
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);
    const result = await service.createClientSecret({
      session: {
        type: 'realtime',
        model: 'eleven_realtime_v1_mini',
        instructions: 'test-value',
        outputModalities: ['test-value'],
        audio: {},
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            parameters: { key: {} },
            responseTimeoutSecs: 1,
            type: 'function',
          },
        ],
        toolChoice: 'test-value',
        temperature: 1,
        maxResponseOutputTokens: 1,
        maxDurationSeconds: 60,
        turnDetection: {
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        tracing: 'auto',
        include: ['test-value'],
        parallelToolCalls: true,
        reasoning: { key: {} },
        truncation: 'test-value',
        prompt: { key: {} },
      },
      expiresAfter: { anchor: 'created_at', seconds: 1 },
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({
      session: {
        type: 'realtime',
        model: 'eleven_realtime_v1_mini',
        instructions: 'test-value',
        output_modalities: ['test-value'],
        audio: {},
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            parameters: { key: {} },
            response_timeout_secs: 1,
            type: 'function',
          },
        ],
        tool_choice: 'test-value',
        temperature: 1,
        max_response_output_tokens: 1,
        max_duration_seconds: 60,
        turn_detection: {
          create_response: true,
          interrupt_response: true,
          threshold: 1,
          prefix_padding_ms: 1,
          silence_duration_ms: 1,
          turn_timeout: 1,
        },
        tracing: 'auto',
        include: ['test-value'],
        parallel_tool_calls: true,
        reasoning: { key: {} },
        truncation: 'test-value',
        prompt: { key: {} },
      },
      expires_after: { anchor: 'created_at', seconds: 1 },
    });
    expect(result).toEqual({
      value: 'test-value',
      expiresAt: 1,
      session: {
        type: 'realtime',
        model: 'eleven_realtime_v1_mini',
        instructions: 'test-value',
        outputModalities: ['test-value'],
        audio: {},
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            parameters: { key: {} },
            responseTimeoutSecs: 1,
            type: 'function',
          },
        ],
        toolChoice: 'test-value',
        temperature: 1,
        maxResponseOutputTokens: 1,
        maxDurationSeconds: 60,
        tracing: 'auto',
      },
    });
  });

  it('createClientSecret decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new RealtimeClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.createClientSecret({
        session: {
          type: 'realtime',
          model: 'eleven_realtime_v1_mini',
          instructions: 'test-value',
          outputModalities: ['test-value'],
          audio: {},
          tools: [
            {
              name: 'test-value',
              description: 'test-value',
              parameters: { key: {} },
              responseTimeoutSecs: 1,
              type: 'function',
            },
          ],
          toolChoice: 'test-value',
          temperature: 1,
          maxResponseOutputTokens: 1,
          maxDurationSeconds: 60,
          turnDetection: {
            createResponse: true,
            interruptResponse: true,
            threshold: 1,
            prefixPaddingMs: 1,
            silenceDurationMs: 1,
            turnTimeout: 1,
          },
          tracing: 'auto',
          include: ['test-value'],
          parallelToolCalls: true,
          reasoning: { key: {} },
          truncation: 'test-value',
          prompt: { key: {} },
        },
        expiresAfter: { anchor: 'created_at', seconds: 1 },
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.createClientSecret({
        session: {
          type: 'realtime',
          model: 'eleven_realtime_v1_mini',
          instructions: 'test-value',
          outputModalities: ['test-value'],
          audio: {},
          tools: [
            {
              name: 'test-value',
              description: 'test-value',
              parameters: { key: {} },
              responseTimeoutSecs: 1,
              type: 'function',
            },
          ],
          toolChoice: 'test-value',
          temperature: 1,
          maxResponseOutputTokens: 1,
          maxDurationSeconds: 60,
          turnDetection: {
            createResponse: true,
            interruptResponse: true,
            threshold: 1,
            prefixPaddingMs: 1,
            silenceDurationMs: 1,
            turnTimeout: 1,
          },
          tracing: 'auto',
          include: ['test-value'],
          parallelToolCalls: true,
          reasoning: { key: {} },
          truncation: 'test-value',
          prompt: { key: {} },
        },
        expiresAfter: { anchor: 'created_at', seconds: 1 },
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
