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
import { ConversationsClient } from '../../../../../../../../src/api/resources/reception/resources/conversations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ConversationsClient (wire)', () => {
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
            conversations: [
              {
                conversation_id: 'test-value',
                workspace_id: 'test-value',
                agent_id: 'test-value',
                channel: 'phone',
                direction: 'inbound',
                call_sid: 'test-value',
                status: 'initiated',
                start_time_unix_secs: 1,
                call_duration_secs: 1,
                usage: {
                  channels: [{ channel: 'phone', quantity: 1 }],
                  llm_tokens: [
                    { charge_type: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 },
                  ],
                  state: 'within_allowance',
                },
                analysis: {
                  title: 'test-value',
                  summary: 'test-value',
                  intent: 'test-value',
                  priority: 'emergency',
                  is_spam: true,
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      xiWorkspaceId: 'test-value',
      agentId: 'test-value',
      cursor: 'test-value',
      pageSize: 1,
      callStartAfterUnix: 1,
      callStartBeforeUnix: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('call_start_after_unix')).toBe('1');
    expect(parsedUrl.searchParams.get('call_start_before_unix')).toBe('1');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      conversations: [
        {
          conversationId: 'test-value',
          workspaceId: 'test-value',
          agentId: 'test-value',
          channel: 'phone',
          direction: 'inbound',
          callSid: 'test-value',
          status: 'initiated',
          startTimeUnixSecs: 1,
          callDurationSecs: 1,
          usage: {
            channels: [{ channel: 'phone', quantity: 1 }],
            llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
            state: 'within_allowance',
          },
          analysis: {
            title: 'test-value',
            summary: 'test-value',
            intent: 'test-value',
            priority: 'emergency',
            isSpam: true,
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({
        xiWorkspaceId: 'test-value',
        agentId: 'test-value',
        cursor: 'test-value',
        pageSize: 1,
        callStartAfterUnix: 1,
        callStartBeforeUnix: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({
        xiWorkspaceId: 'test-value',
        agentId: 'test-value',
        cursor: 'test-value',
        pageSize: 1,
        callStartAfterUnix: 1,
        callStartBeforeUnix: 1,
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
            conversation_id: 'test-value',
            workspace_id: 'test-value',
            agent_id: 'test-value',
            channel: 'phone',
            direction: 'inbound',
            call_sid: 'test-value',
            status: 'initiated',
            start_time_unix_secs: 1,
            call_duration_secs: 1,
            usage: {
              channels: [{ channel: 'phone', quantity: 1 }],
              llm_tokens: [{ charge_type: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
              state: 'within_allowance',
            },
            analysis: {
              title: 'test-value',
              summary: 'test-value',
              intent: 'test-value',
              priority: 'emergency',
              is_spam: true,
            },
            recording_available: true,
            transcript: [{ role: 'receptionist', message: 'test-value', time_in_call_secs: 1 }],
            messages: [
              {
                message_id: 'test-value',
                body: 'test-value',
                from_name: 'test-value',
                from_phone: 'test-value',
                phone_verified: true,
                label: 'test-value',
                priority: 'emergency',
                created_at_unix: 1,
              },
            ],
            knowledge_gaps: [
              {
                knowledge_gap_id: 'test-value',
                question: 'test-value',
                answer: 'test-value',
                status: 'open',
                created_at_unix: 1,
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    const headers = init.headers as Record<string, string>;
    expect(headers['xi-workspace-id']).toBe('test-value');
    expect(result).toEqual({
      conversationId: 'test-value',
      workspaceId: 'test-value',
      agentId: 'test-value',
      channel: 'phone',
      direction: 'inbound',
      callSid: 'test-value',
      status: 'initiated',
      startTimeUnixSecs: 1,
      callDurationSecs: 1,
      usage: {
        channels: [{ channel: 'phone', quantity: 1 }],
        llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
        state: 'within_allowance',
      },
      analysis: {
        title: 'test-value',
        summary: 'test-value',
        intent: 'test-value',
        priority: 'emergency',
        isSpam: true,
      },
      recordingAvailable: true,
      transcript: [{ role: 'receptionist', message: 'test-value', timeInCallSecs: 1 }],
      messages: [
        {
          messageId: 'test-value',
          body: 'test-value',
          fromName: 'test-value',
          fromPhone: 'test-value',
          phoneVerified: true,
          label: 'test-value',
          priority: 'emergency',
          createdAtUnix: 1,
        },
      ],
      knowledgeGaps: [
        {
          knowledgeGapId: 'test-value',
          question: 'test-value',
          answer: 'test-value',
          status: 'open',
          createdAtUnix: 1,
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

    const service = new ConversationsClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { xiWorkspaceId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
