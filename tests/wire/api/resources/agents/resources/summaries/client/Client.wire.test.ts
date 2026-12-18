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
import { SummariesClient } from '../../../../../../../../src/api/resources/agents/resources/summaries/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('SummariesClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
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
                agent_id: 'test-value',
                name: 'test-value',
                voice_id: 'test-value',
                tags: ['test-value'],
                created_at_unix_secs: 1,
                updated_at_unix_secs: 1,
                access_info: {
                  is_creator: true,
                  creator_name: 'test-value',
                  creator_email: 'test-value',
                  role: 'admin',
                },
                last_call_time_unix_secs: 1,
                archived: true,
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

    const service = new SummariesClient({ baseUrl } as BaseClientOptions);
    const result = await service.get({ agentIds: [] });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    // 'agent_ids' is array-typed; the empty-array sample serializes to no query key.
    expect(parsedUrl.searchParams.has('agent_ids')).toBe(false);
    expect(result).toEqual({
      key: {
        status: 'success',
        data: {
          agentId: 'test-value',
          name: 'test-value',
          voiceId: 'test-value',
          tags: ['test-value'],
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          lastCallTimeUnixSecs: 1,
          archived: true,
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

    const service = new SummariesClient({ baseUrl } as BaseClientOptions);

    await expect(service.get({ agentIds: [] })).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get({ agentIds: [] })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
