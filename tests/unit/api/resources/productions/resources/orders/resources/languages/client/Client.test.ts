import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { LanguagesClient } from '../../../../../../../../../../src/api/resources/productions/resources/orders/resources/languages/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('LanguagesClient', () => {
  it('list builds the expected request', async () => {
    const service = new LanguagesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('dub');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/productions/orders/languages/{order_item_kind}');
    expect(request.pathParams.get('order_item_kind')?.value).toEqual('dub');
  });
});
