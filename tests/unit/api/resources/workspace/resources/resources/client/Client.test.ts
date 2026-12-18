import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ResourcesClient } from '../../../../../../../../src/api/resources/workspace/resources/resources/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ResourcesClient', () => {
  it('get builds the expected request', async () => {
    const service = new ResourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { resourceType: 'voice' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/workspace/resources/{resource_id}');
    expect(request.pathParams.get('resource_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('resource_type')?.value).toEqual('voice');
  });

  it('share builds the expected request', async () => {
    const service = new ResourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.share('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/resources/{resource_id}/share');
    expect(request.pathParams.get('resource_id')?.value).toEqual('test-value');
  });

  it('unshare builds the expected request', async () => {
    const service = new ResourcesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.unshare('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/resources/{resource_id}/unshare');
    expect(request.pathParams.get('resource_id')?.value).toEqual('test-value');
  });
});
