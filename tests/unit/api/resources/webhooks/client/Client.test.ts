import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { WebhooksClient } from '../../../../../../src/api/resources/webhooks/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('WebhooksClient', () => {
  it('list builds the expected request', async () => {
    const service = new WebhooksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ includeUsages: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/workspace/webhooks');
    expect(request.queryParams.get('include_usages')?.value).toEqual(true);
  });

  it('create builds the expected request', async () => {
    const service = new WebhooksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/webhooks');
  });

  it('update builds the expected request', async () => {
    const service = new WebhooksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/workspace/webhooks/{webhook_id}');
    expect(request.pathParams.get('webhook_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new WebhooksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/workspace/webhooks/{webhook_id}');
    expect(request.pathParams.get('webhook_id')?.value).toEqual('test-value');
  });

  it('test builds the expected request', async () => {
    const service = new WebhooksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.test('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/webhooks/{webhook_id}/test');
    expect(request.pathParams.get('webhook_id')?.value).toEqual('test-value');
  });

  it('redeliver builds the expected request', async () => {
    const service = new WebhooksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.redeliver('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/workspace/webhooks/{webhook_id}/deliveries/{delivery_id}/redeliver',
    );
    expect(request.pathParams.get('webhook_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('delivery_id')?.value).toEqual('test-value');
  });
});
