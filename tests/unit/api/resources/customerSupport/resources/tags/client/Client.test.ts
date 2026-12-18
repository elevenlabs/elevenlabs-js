import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TagsClient } from '../../../../../../../../src/api/resources/customerSupport/resources/tags/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('TagsClient', () => {
  it('list builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ ids: [], includeArchived: true, pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/support/tags');
    expect(request.queryParams.get('ids')?.value).toEqual([]);
    expect(request.queryParams.get('include_archived')?.value).toEqual(true);
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/support/tags');
  });

  it('update builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/support/tags/{tag_id}');
    expect(request.pathParams.get('tag_id')?.value).toEqual('test-value');
  });
});
