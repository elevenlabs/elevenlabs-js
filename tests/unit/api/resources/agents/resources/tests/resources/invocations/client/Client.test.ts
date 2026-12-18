import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { InvocationsClient } from '../../../../../../../../../../src/api/resources/agents/resources/tests/resources/invocations/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('InvocationsClient', () => {
  it('list builds the expected request', async () => {
    const service = new InvocationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      agentId: 'test-value',
      branchId: 'test-value',
      createdByUserId: 'test-value',
      testId: 'test-value',
      startTime: 1,
      endTime: 1,
      versionId: 'test-value',
      pageSize: 1,
      search: 'test-value',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/test-invocations');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('created_by_user_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('test_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('start_time')?.value).toEqual(1);
    expect(request.queryParams.get('end_time')?.value).toEqual(1);
    expect(request.queryParams.get('version_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new InvocationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/test-invocations/{test_invocation_id}');
    expect(request.pathParams.get('test_invocation_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new InvocationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/test-invocations/{test_invocation_id}');
    expect(request.pathParams.get('test_invocation_id')?.value).toEqual('test-value');
  });

  it('cancel builds the expected request', async () => {
    const service = new InvocationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.cancel('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/test-invocations/{test_invocation_id}/cancel');
    expect(request.pathParams.get('test_invocation_id')?.value).toEqual('test-value');
  });

  it('resubmit builds the expected request', async () => {
    const service = new InvocationsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.resubmit('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/test-invocations/{test_invocation_id}/resubmit');
    expect(request.pathParams.get('test_invocation_id')?.value).toEqual('test-value');
  });
});
