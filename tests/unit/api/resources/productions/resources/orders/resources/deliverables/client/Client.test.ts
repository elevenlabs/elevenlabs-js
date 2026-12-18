import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DeliverablesClient } from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/deliverables/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('DeliverablesClient', () => {
  it('list builds the expected request', async () => {
    const service = new DeliverablesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/productions/orders/{order_id}/deliverables');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
  });
});
