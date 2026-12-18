import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { MergeProposalsClient } from '../../../../../../../../src/api/resources/agents/resources/mergeProposals/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('MergeProposalsClient', () => {
  it('list builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', {
      status: 'open',
      sourceBranchId: 'test-value',
      targetBranchId: 'test-value',
      search: 'test-value',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/merge-proposals');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('status')?.value).toEqual('open');
    expect(request.queryParams.get('source_branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('target_branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/merge-proposals');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('merge_proposal_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('merge_proposal_id')?.value).toEqual('test-value');
  });

  it('submitReview builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.submitReview('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/reviews',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('merge_proposal_id')?.value).toEqual('test-value');
  });

  it('addComment builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.addComment('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/comments',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('merge_proposal_id')?.value).toEqual('test-value');
  });

  it('merge builds the expected request', async () => {
    const service = new MergeProposalsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.merge('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/convai/agents/{agent_id}/merge-proposals/{merge_proposal_id}/merge',
    );
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('merge_proposal_id')?.value).toEqual('test-value');
  });
});
