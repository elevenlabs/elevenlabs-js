import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TagsClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/tags/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('TagsClient', () => {
  it('assign builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.assign('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/tags');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });

  it('unassign builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.unassign('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/tags/{tag_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('tag_id')?.value).toEqual('test-value');
  });

  it('list builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/tags');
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
    expect(request.path).toBe('/v1/convai/tags');
  });

  it('get builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/tags/{tag_id}');
    expect(request.pathParams.get('tag_id')?.value).toEqual('test-value');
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
    expect(request.path).toBe('/v1/convai/tags/{tag_id}');
    expect(request.pathParams.get('tag_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new TagsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/tags/{tag_id}');
    expect(request.pathParams.get('tag_id')?.value).toEqual('test-value');
  });
});
