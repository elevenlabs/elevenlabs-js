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
import { UserMemoryClient } from '../../../../../../../../src/api/resources/agents/resources/userMemory/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('UserMemoryClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('erase sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(JSON.stringify({ erased_at_unix_secs: 1, opted_out: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new UserMemoryClient({ baseUrl } as BaseClientOptions);
    const result = await service.erase('test-value', { userId: 'test-value', optOut: true });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ user_id: 'test-value', opt_out: true });
    expect(result).toEqual({ erasedAtUnixSecs: 1, optedOut: true });
  });

  it('erase decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new UserMemoryClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.erase('test-value', { userId: 'test-value', optOut: true }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.erase('test-value', { userId: 'test-value', optOut: true }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('export sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            agent_id: 'test-value',
            user_id: 'test-value',
            exported_at_unix_secs: 1,
            entities: [
              {
                id: 'test-value',
                name: 'test-value',
                type: 'test-value',
                is_user: true,
                relations: [
                  {
                    id: 'test-value',
                    attribute: 'test-value',
                    text: 'test-value',
                    valid_from: 'test-value',
                    valid_to: 'test-value',
                    learned_at_unix_secs: 1,
                    invalidated_at_unix_secs: 1,
                    reference_count: 1,
                    last_seen_conversation_id: 'test-value',
                  },
                ],
                facts: [
                  {
                    id: 'test-value',
                    attribute: 'test-value',
                    text: 'test-value',
                    valid_from: 'test-value',
                    valid_to: 'test-value',
                    learned_at_unix_secs: 1,
                    invalidated_at_unix_secs: 1,
                    reference_count: 1,
                    last_seen_conversation_id: 'test-value',
                  },
                ],
                events: [
                  {
                    id: 'test-value',
                    attribute: 'test-value',
                    text: 'test-value',
                    valid_from: 'test-value',
                    valid_to: 'test-value',
                    learned_at_unix_secs: 1,
                    invalidated_at_unix_secs: 1,
                    reference_count: 1,
                    last_seen_conversation_id: 'test-value',
                  },
                ],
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

    const service = new UserMemoryClient({ baseUrl } as BaseClientOptions);
    const result = await service.export('test-value', { userId: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ user_id: 'test-value' });
    expect(result).toEqual({
      agentId: 'test-value',
      userId: 'test-value',
      exportedAtUnixSecs: 1,
      entities: [
        {
          id: 'test-value',
          name: 'test-value',
          type: 'test-value',
          isUser: true,
          relations: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
          facts: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
          events: [
            {
              id: 'test-value',
              attribute: 'test-value',
              text: 'test-value',
              validFrom: 'test-value',
              validTo: 'test-value',
              learnedAtUnixSecs: 1,
              invalidatedAtUnixSecs: 1,
              referenceCount: 1,
              lastSeenConversationId: 'test-value',
            },
          ],
        },
      ],
    });
  });

  it('export decodes a 422 response as UnprocessableEntityError', async () => {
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

    const service = new UserMemoryClient({ baseUrl } as BaseClientOptions);

    await expect(service.export('test-value', { userId: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.export('test-value', { userId: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
