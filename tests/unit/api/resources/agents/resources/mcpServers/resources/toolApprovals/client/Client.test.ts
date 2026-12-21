import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ToolApprovalsClient } from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolApprovals/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('ToolApprovalsClient', () => {
  it('create builds the expected request', async () => {
    const service = new ToolApprovalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/mcp-servers/{mcp_server_id}/tool-approvals');
    expect(request.pathParams.get('mcp_server_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new ToolApprovalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/mcp-servers/{mcp_server_id}/tool-approvals/{tool_name}');
    expect(request.pathParams.get('mcp_server_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('tool_name')?.value).toEqual('test-value');
  });
});
