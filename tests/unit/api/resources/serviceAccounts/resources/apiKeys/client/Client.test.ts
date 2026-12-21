import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ApiKeysClient } from '../../../../../../../../src/api/resources/serviceAccounts/resources/apiKeys/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ApiKeysClient', () => {
  it('list builds the expected request', async () => {
    const service = new ApiKeysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/service-accounts/{service_account_user_id}/api-keys');
    expect(request.pathParams.get('service_account_user_id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new ApiKeysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/service-accounts/{service_account_user_id}/api-keys');
    expect(request.pathParams.get('service_account_user_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new ApiKeysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', 'test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe(
      '/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}',
    );
    expect(request.pathParams.get('service_account_user_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('api_key_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new ApiKeysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}',
    );
    expect(request.pathParams.get('service_account_user_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('api_key_id')?.value).toEqual('test-value');
  });

  it('disable builds the expected request', async () => {
    const service = new ApiKeysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.disable('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/service-accounts/{service_account_user_id}/api-keys/{api_key_id}/disable',
    );
    expect(request.pathParams.get('service_account_user_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('api_key_id')?.value).toEqual('test-value');
  });
});
