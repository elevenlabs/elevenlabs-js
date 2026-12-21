import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AgentsClient } from '../../../../../../src/api/resources/agents/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('AgentsClient', () => {
  it('create builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({ ...({} as any), enableVersioning: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/create');
    expect(request.queryParams.get('enable_versioning')?.value).toEqual(true);
  });

  it('get builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', {
      versionId: 'test-value',
      branchId: 'test-value',
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_procedure_generated_workflow_elements')?.value).toEqual(
      true,
    );
  });

  it('update builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {
      ...({} as any),
      enableVersioningIfNotEnabled: true,
      branchId: 'test-value',
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('enable_versioning_if_not_enabled')?.value).toEqual(true);
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_procedure_generated_workflow_elements')?.value).toEqual(
      true,
    );
  });

  it('delete builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { force: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('force')?.value).toEqual(true);
  });

  it('list builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      pageSize: 1,
      search: 'test-value',
      archived: true,
      showOnlyOwnedAgents: true,
      createdByUserId: 'test-value',
      tags: [],
      sortDirection: 'asc',
      sortBy: 'name',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('archived')?.value).toEqual(true);
    expect(request.queryParams.get('show_only_owned_agents')?.value).toEqual(true);
    expect(request.queryParams.get('created_by_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('tags')?.value).toEqual([]);
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('sort_by')?.value).toEqual('name');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('duplicate builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.duplicate('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/duplicate');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('runTests builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.runTests('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/run-tests');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('ragIndexOverview builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.ragIndexOverview();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/rag-index');
  });

  it('getDocumentRagIndexes builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getDocumentRagIndexes('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/{documentation_id}/rag-index');
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
  });

  it('deleteDocumentRagIndex builds the expected request', async () => {
    const service = new AgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.deleteDocumentRagIndex('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/convai/knowledge-base/{documentation_id}/rag-index/{rag_index_id}',
    );
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('rag_index_id')?.value).toEqual('test-value');
  });
});
