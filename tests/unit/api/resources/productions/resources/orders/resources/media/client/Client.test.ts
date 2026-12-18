import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { MediaClient } from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/media/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('MediaClient', () => {
  it('register builds the expected request', async () => {
    const service = new MediaClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.register('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/productions/orders/{order_id}/media');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new MediaClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/productions/orders/{order_id}/media/{media_id}');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('media_id')?.value).toEqual('test-value');
  });
});
