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
import { ExecutionsClient } from '../../../../../../../../../../src/api/resources/agents/resources/tools/resources/executions/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('ExecutionsClient (wire)', () => {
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
            executions: [
              {
                tool_id: 'test-value',
                tool_request_id: 'test-value',
                conversation_id: 'test-value',
                agent_id: 'test-value',
                branch_id: 'test-value',
                timestamp: 1,
                latency_secs: 1,
                is_error: true,
                request_payload: 'test-value',
                response_payload: 'test-value',
                error_message: 'test-value',
                error_type: 'test-value',
                id: 'test-value',
                tool_call_details: {
                  method: 'test-value',
                  url: 'test-value',
                  headers: { key: 'test-value' },
                  path_params: { key: 'test-value' },
                  query_params: { key: 'test-value' },
                  body: 'test-value',
                  type: 'webhook',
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

    const service = new ExecutionsClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value', {
      cursor: 'test-value',
      pageSize: 1,
      isError: true,
      agentId: 'test-value',
      branchId: 'test-value',
      startTime: 1,
      endTime: 1,
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('cursor')).toBe('test-value');
    expect(parsedUrl.searchParams.get('page_size')).toBe('1');
    expect(parsedUrl.searchParams.get('is_error')).toBe('true');
    expect(parsedUrl.searchParams.get('agent_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('branch_id')).toBe('test-value');
    expect(parsedUrl.searchParams.get('start_time')).toBe('1');
    expect(parsedUrl.searchParams.get('end_time')).toBe('1');
    expect(result).toEqual({
      executions: [
        {
          toolId: 'test-value',
          toolRequestId: 'test-value',
          conversationId: 'test-value',
          agentId: 'test-value',
          branchId: 'test-value',
          timestamp: 1,
          latencySecs: 1,
          isError: true,
          requestPayload: 'test-value',
          responsePayload: 'test-value',
          errorMessage: 'test-value',
          errorType: 'test-value',
          id: 'test-value',
          toolCallDetails: {
            method: 'test-value',
            url: 'test-value',
            headers: { key: 'test-value' },
            pathParams: { key: 'test-value' },
            queryParams: { key: 'test-value' },
            body: 'test-value',
            type: 'webhook',
          },
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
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

    const service = new ExecutionsClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.get('test-value', {
        cursor: 'test-value',
        pageSize: 1,
        isError: true,
        agentId: 'test-value',
        branchId: 'test-value',
        startTime: 1,
        endTime: 1,
      }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.get('test-value', {
        cursor: 'test-value',
        pageSize: 1,
        isError: true,
        agentId: 'test-value',
        branchId: 'test-value',
        startTime: 1,
        endTime: 1,
      }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
