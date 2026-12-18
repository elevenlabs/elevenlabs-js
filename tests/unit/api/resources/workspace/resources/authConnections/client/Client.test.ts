import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AuthConnectionsClient } from '../../../../../../../../src/api/resources/workspace/resources/authConnections/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('AuthConnectionsClient', () => {
  it('list builds the expected request', async () => {
    const service = new AuthConnectionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/workspace/auth-connections');
  });

  it('create builds the expected request', async () => {
    const service = new AuthConnectionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/auth-connections');
  });

  it('update builds the expected request', async () => {
    const service = new AuthConnectionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/workspace/auth-connections/{auth_connection_id}');
    expect(request.pathParams.get('auth_connection_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new AuthConnectionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/workspace/auth-connections/{auth_connection_id}');
    expect(request.pathParams.get('auth_connection_id')?.value).toEqual('test-value');
  });
});
