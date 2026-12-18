import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { StockClient } from '../../../../../../../../../../src/api/resources/reception/resources/products/resources/stock/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('StockClient', () => {
  it('set builds the expected request', async () => {
    const service = new StockClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.set('test-value', { ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/reception/products/{product_id}/stock');
    expect(request.pathParams.get('product_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('adjust builds the expected request', async () => {
    const service = new StockClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.adjust('test-value', { ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/products/{product_id}/stock/adjust');
    expect(request.pathParams.get('product_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});
