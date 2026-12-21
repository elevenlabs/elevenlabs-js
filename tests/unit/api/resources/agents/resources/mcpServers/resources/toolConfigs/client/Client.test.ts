import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ToolConfigsClient } from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolConfigs/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('ToolConfigsClient', () => {
  it('create builds the expected request', async () => {
    const service = new ToolConfigsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', { ...({} as any), environment: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs');
    expect(request.pathParams.get('mcp_server_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('environment')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new ToolConfigsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}');
    expect(request.pathParams.get('mcp_server_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('tool_name')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new ToolConfigsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', 'test-value', { ...({} as any), environment: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}');
    expect(request.pathParams.get('mcp_server_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('tool_name')?.value).toEqual('test-value');
    expect(request.queryParams.get('environment')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new ToolConfigsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/mcp-servers/{mcp_server_id}/tool-configs/{tool_name}');
    expect(request.pathParams.get('mcp_server_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('tool_name')?.value).toEqual('test-value');
  });
});
