import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DeploymentsClient } from '../../../../../../../../src/api/resources/agents/resources/deployments/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('DeploymentsClient', () => {
  it('list builds the expected request', async () => {
    const service = new DeploymentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', { page: 1, pageSize: 1 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/deployments');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page')?.value).toEqual(1);
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
  });

  it('create builds the expected request', async () => {
    const service = new DeploymentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/deployments');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });
});
