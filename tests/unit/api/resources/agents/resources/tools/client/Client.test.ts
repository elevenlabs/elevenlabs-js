import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ToolsClient } from '../../../../../../../../src/api/resources/agents/resources/tools/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ToolsClient', () => {
  it('list builds the expected request', async () => {
    const service = new ToolsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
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

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/tools');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('show_only_owned_documents')?.value).toEqual(true);
    expect(request.queryParams.get('created_by_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('types')?.value).toEqual([]);
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('sort_by')?.value).toEqual('name');
    expect(request.queryParams.get('used_by_agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new ToolsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/tools');
  });

  it('get builds the expected request', async () => {
    const service = new ToolsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { environment: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/tools/{tool_id}');
    expect(request.pathParams.get('tool_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('environment')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new ToolsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/tools/{tool_id}');
    expect(request.pathParams.get('tool_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new ToolsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { force: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/tools/{tool_id}');
    expect(request.pathParams.get('tool_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('force')?.value).toEqual(true);
  });

  it('getDependentAgents builds the expected request', async () => {
    const service = new ToolsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getDependentAgents('test-value', {
      cursor: 'test-value',
      pageSize: 1,
      includeBranches: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/tools/{tool_id}/dependent-agents');
    expect(request.pathParams.get('tool_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('include_branches')?.value).toEqual(true);
  });
});
