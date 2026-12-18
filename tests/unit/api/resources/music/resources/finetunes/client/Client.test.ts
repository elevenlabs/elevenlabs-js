import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { FinetunesClient } from '../../../../../../../../src/api/resources/music/resources/finetunes/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('FinetunesClient', () => {
  it('list builds the expected request', async () => {
    const service = new FinetunesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
      pageSize: 1,
      visibility: 'private',
      createdBy: 'self',
      sort: 'created_at',
      sortDirection: 'asc',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/music/finetunes');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('visibility')?.value).toEqual('private');
    expect(request.queryParams.get('created_by')?.value).toEqual('self');
    expect(request.queryParams.get('sort')?.value).toEqual('created_at');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
  });

  it('create builds the expected request', async () => {
    const service = new FinetunesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/finetunes');
  });

  it('get builds the expected request', async () => {
    const service = new FinetunesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/music/finetunes/{finetune_id}');
    expect(request.pathParams.get('finetune_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new FinetunesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/music/finetunes/{finetune_id}');
    expect(request.pathParams.get('finetune_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new FinetunesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/music/finetunes/{finetune_id}');
    expect(request.pathParams.get('finetune_id')?.value).toEqual('test-value');
  });
});
