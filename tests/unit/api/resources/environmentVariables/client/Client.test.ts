import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { EnvironmentVariablesClient } from '../../../../../../src/api/resources/environmentVariables/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('EnvironmentVariablesClient', () => {
  it('list builds the expected request', async () => {
    const service = new EnvironmentVariablesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
      pageSize: 1,
      label: 'test-value',
      environment: 'test-value',
      type: 'string',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/environment-variables');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('label')?.value).toEqual('test-value');
    expect(request.queryParams.get('environment')?.value).toEqual('test-value');
    expect(request.queryParams.get('type')?.value).toEqual('string');
  });

  it('create builds the expected request', async () => {
    const service = new EnvironmentVariablesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/environment-variables');
  });

  it('get builds the expected request', async () => {
    const service = new EnvironmentVariablesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/environment-variables/{env_var_id}');
    expect(request.pathParams.get('env_var_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new EnvironmentVariablesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/environment-variables/{env_var_id}');
    expect(request.pathParams.get('env_var_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new EnvironmentVariablesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/environment-variables/{env_var_id}');
    expect(request.pathParams.get('env_var_id')?.value).toEqual('test-value');
  });
});
