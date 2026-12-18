import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DubbingClient } from '../../../../../../src/api/resources/dubbing/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('DubbingClient', () => {
  it('list builds the expected request', async () => {
    const service = new DubbingClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
      pageSize: 1,
      dubbingStatus: 'dubbing',
      dubbingStatuses: [],
      dubbingModels: [],
      targetLanguageCodes: [],
      creationSources: [],
      filterByCreator: 'personal',
      orderBy: 'created_at',
      orderDirection: 'DESCENDING',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/dubbing');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('dubbing_status')?.value).toEqual('dubbing');
    expect(request.queryParams.get('dubbing_statuses')?.value).toEqual([]);
    expect(request.queryParams.get('dubbing_models')?.value).toEqual([]);
    expect(request.queryParams.get('target_language_codes')?.value).toEqual([]);
    expect(request.queryParams.get('creation_sources')?.value).toEqual([]);
    expect(request.queryParams.get('filter_by_creator')?.value).toEqual('personal');
    expect(request.queryParams.get('order_by')?.value).toEqual('created_at');
    expect(request.queryParams.get('order_direction')?.value).toEqual('DESCENDING');
  });

  it('create builds the expected request', async () => {
    const service = new DubbingClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/dubbing');
  });

  it('get builds the expected request', async () => {
    const service = new DubbingClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/dubbing/{dubbing_id}');
    expect(request.pathParams.get('dubbing_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new DubbingClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/dubbing/{dubbing_id}');
    expect(request.pathParams.get('dubbing_id')?.value).toEqual('test-value');
  });
});
