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
import { ToolsClient } from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/tools/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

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
            success: true,
            tools: [
              {
                name: 'test-value',
                title: 'test-value',
                description: 'test-value',
                inputSchema: { key: {} },
                execution: {},
                outputSchema: { key: {} },
                icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'] }],
                annotations: {
                  title: 'test-value',
                  readOnlyHint: true,
                  destructiveHint: true,
                  idempotentHint: true,
                  openWorldHint: true,
                },
                _meta: { key: {} },
              },
            ],
            tool_approval_statuses: [
              {
                tool_id: 'test-value',
                state: 'up_to_date',
                approval_policy: 'auto_approved',
                approved_definition: { description: 'test-value', input_schema: { key: {} } },
              },
            ],
            error_message: 'test-value',
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new ToolsClient({ baseUrl } as BaseClientOptions);
    const result = await service.list('test-value', { environment: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.searchParams.get('environment')).toBe('test-value');
    expect(result).toEqual({
      success: true,
      tools: [
        {
          name: 'test-value',
          title: 'test-value',
          description: 'test-value',
          inputSchema: { key: {} },
          execution: {},
          outputSchema: { key: {} },
          icons: [{ src: 'test-value', mimeType: 'test-value', sizes: ['test-value'] }],
          annotations: {
            title: 'test-value',
            readOnlyHint: true,
            destructiveHint: true,
            idempotentHint: true,
            openWorldHint: true,
          },
          meta: { key: {} },
        },
      ],
      toolApprovalStatuses: [
        {
          toolId: 'test-value',
          state: 'up_to_date',
          approvalPolicy: 'auto_approved',
          approvedDefinition: { description: 'test-value', inputSchema: { key: {} } },
        },
      ],
      errorMessage: 'test-value',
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

    await expect(service.list('test-value', { environment: 'test-value' })).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.list('test-value', { environment: 'test-value' })).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
