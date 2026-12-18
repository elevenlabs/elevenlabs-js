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
import { UsageClient } from '../../../../../../../../../../src/api/resources/reception/resources/workspaces/resources/usage/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('UsageClient (wire)', () => {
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
            start_unix: 1,
            end_unix: 1,
            workspaces: [
              {
                channels: [{ channel: 'phone', quantity: 1 }],
                llm_tokens: [
                  { charge_type: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 },
                ],
                workspace_id: 'test-value',
                business_name: 'test-value',
                metadata: { key: 'test-value' },
                phone_numbers: ['test-value'],
                receptionists: [
                  {
                    channels: [{ channel: 'phone', quantity: 1 }],
                    llm_tokens: [
                      { charge_type: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 },
                    ],
                    agent_id: 'test-value',
                  },
                ],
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

    const service = new UsageClient({ baseUrl } as BaseClientOptions);
    const result = await service.list({
      startUnix: 0,
      endUnix: 0,
      cursor: 'test-value',
      pageSize: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.searchParams.get('start_unix')).toBe('0');
    expect(parsedUrl.searchParams.get('end_unix')).toBe('0');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(result).toEqual({
      startUnix: 1,
      endUnix: 1,
      workspaces: [
        {
          channels: [{ channel: 'phone', quantity: 1 }],
          llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
          workspaceId: 'test-value',
          businessName: 'test-value',
          metadata: { key: 'test-value' },
          phoneNumbers: ['test-value'],
          receptionists: [
            {
              channels: [{ channel: 'phone', quantity: 1 }],
              llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
              agentId: 'test-value',
            },
          ],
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

    const service = new UsageClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.list({ startUnix: 0, endUnix: 0, cursor: 'test-value', pageSize: 1 }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.list({ startUnix: 0, endUnix: 0, cursor: 'test-value', pageSize: 1 }),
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
            channels: [{ channel: 'phone', quantity: 1 }],
            llm_tokens: [{ charge_type: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
            workspace_id: 'test-value',
            business_name: 'test-value',
            metadata: { key: 'test-value' },
            phone_numbers: ['test-value'],
            receptionists: [
              {
                channels: [{ channel: 'phone', quantity: 1 }],
                llm_tokens: [
                  { charge_type: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 },
                ],
                agent_id: 'test-value',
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

    const service = new UsageClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', { startUnix: 0, endUnix: 0 });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('start_unix')).toBe('0');
    expect(parsedUrl.searchParams.get('end_unix')).toBe('0');
    expect(result).toEqual({
      channels: [{ channel: 'phone', quantity: 1 }],
      llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
      phoneNumbers: ['test-value'],
      receptionists: [
        {
          channels: [{ channel: 'phone', quantity: 1 }],
          llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
          agentId: 'test-value',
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

    const service = new UsageClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value', { startUnix: 0, endUnix: 0 })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.get('test-value', { startUnix: 0, endUnix: 0 })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
