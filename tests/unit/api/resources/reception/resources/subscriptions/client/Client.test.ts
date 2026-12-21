import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SubscriptionsClient } from '../../../../../../../../src/api/resources/reception/resources/subscriptions/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('SubscriptionsClient', () => {
  it('assign builds the expected request', async () => {
    const service = new SubscriptionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.assign('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/{workspace_id}/subscription');
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('change builds the expected request', async () => {
    const service = new SubscriptionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.change('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/{workspace_id}/subscription');
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('unassign builds the expected request', async () => {
    const service = new SubscriptionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.unassign('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/{workspace_id}/subscription');
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('restore builds the expected request', async () => {
    const service = new SubscriptionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.restore('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/reception/reseller/workspaces/{workspace_id}/subscription/restore',
    );
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('cancelPendingDowngrade builds the expected request', async () => {
    const service = new SubscriptionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.cancelPendingDowngrade('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/reception/reseller/workspaces/{workspace_id}/subscription/cancel-downgrade',
    );
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });
});
