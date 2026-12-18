import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { FilesClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/files/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('FilesClient', () => {
  it('get builds the expected request', async () => {
    const service = new FilesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/files/{file_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('file_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new FilesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/files/{file_id}');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('file_id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new FilesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/files');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });
});
