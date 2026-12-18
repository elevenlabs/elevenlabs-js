import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DraftsClient } from '../../../../../../../../src/api/resources/agents/resources/drafts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('DraftsClient', () => {
  it('create builds the expected request', async () => {
    const service = new DraftsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', { ...({} as any), branchId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/drafts');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new DraftsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { branchId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/drafts');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
  });
});
