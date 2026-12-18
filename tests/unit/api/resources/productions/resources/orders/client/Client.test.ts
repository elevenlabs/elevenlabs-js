import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { OrdersClient } from '../../../../../../../../src/api/resources/productions/resources/orders/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('OrdersClient', () => {
  it('list builds the expected request', async () => {
    const service = new OrdersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      pageSize: 100,
      offset: 0,
      status: [],
      startDate: new Date('2024-01-01T00:00:00.000Z'),
      endDate: new Date('2024-01-01T00:00:00.000Z'),
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/productions/orders');
    expect(request.queryParams.get('page_size')?.value).toEqual(100);
    expect(request.queryParams.get('offset')?.value).toEqual(0);
    expect(request.queryParams.get('status')?.value).toEqual([]);
    expect(request.queryParams.get('start_date')?.value).toEqual('2024-01-01T00:00:00.000Z');
    expect(request.queryParams.get('end_date')?.value).toEqual('2024-01-01T00:00:00.000Z');
  });

  it('create builds the expected request', async () => {
    const service = new OrdersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/productions/orders');
  });

  it('get builds the expected request', async () => {
    const service = new OrdersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/productions/orders/{order_id}');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new OrdersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/productions/orders/{order_id}');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
  });

  it('submit builds the expected request', async () => {
    const service = new OrdersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.submit('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/productions/orders/{order_id}/submit');
    expect(request.pathParams.get('order_id')?.value).toEqual('test-value');
  });
});
