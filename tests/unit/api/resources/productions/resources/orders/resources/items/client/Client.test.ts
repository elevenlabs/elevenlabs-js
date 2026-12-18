import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ItemsClient } from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/items/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('ItemsClient', () => {
  it('upsert builds the expected request', async () => {
    const service = new ItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.upsert('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/productions/orders/{order_id}/items');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
  });

  it('remove builds the expected request', async () => {
    const service = new ItemsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.remove('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/productions/orders/{order_id}/items/{item_id}');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('item_id')?.value).toEqual('test-value');
  });
});
