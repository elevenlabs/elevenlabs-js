import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { BranchesClient } from '../../../../../../../../src/api/resources/agents/resources/branches/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('BranchesClient', () => {
  it('list builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', {
      includeArchived: true,
      limit: 100,
      page: 1,
      includeCommitStatus: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_archived')?.value).toEqual(true);
    expect(request.queryParams.get('limit')?.value).toEqual(100);
    expect(request.queryParams.get('page')?.value).toEqual(1);
    expect(request.queryParams.get('include_commit_status')?.value).toEqual(true);
  });

  it('create builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
  });

  it('previewMerge builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.previewMerge('test-value', 'test-value', {
      targetBranchId: 'test-value',
      force: true,
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/branches/{source_branch_id}/merge-preview',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('source_branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('target_branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('force')?.value).toEqual(true);
    expect(request.queryParams.get('include_procedure_generated_workflow_elements')?.value).toEqual(
      true,
    );
  });

  it('merge builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.merge('test-value', 'test-value', {
      ...({} as any),
      targetBranchId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{source_branch_id}/merge');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('source_branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('target_branch_id')?.value).toEqual('test-value');
  });

  it('previewRebase builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.previewRebase('test-value', 'test-value', {
      sourceBranchId: 'test-value',
      includeProcedureGeneratedWorkflowElements: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}/rebase-preview');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('source_branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_procedure_generated_workflow_elements')?.value).toEqual(
      true,
    );
  });

  it('rebase builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.rebase('test-value', 'test-value', {
      ...({} as any),
      sourceBranchId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}/rebase');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('source_branch_id')?.value).toEqual('test-value');
  });

  it('revert builds the expected request', async () => {
    const service = new BranchesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.revert('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/branches/{branch_id}/revert');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('branch_id')?.value).toEqual('test-value');
  });
});
