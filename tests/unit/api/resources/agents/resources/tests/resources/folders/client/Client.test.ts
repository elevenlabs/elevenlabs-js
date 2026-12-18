import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { FoldersClient } from '../../../../../../../../../../src/api/resources/agents/resources/tests/resources/folders/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('FoldersClient', () => {
  it('create builds the expected request', async () => {
    const service = new FoldersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agent-testing/folders');
  });

  it('get builds the expected request', async () => {
    const service = new FoldersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agent-testing/folders/{folder_id}');
    expect(request.pathParams.get('folder_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new FoldersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/agent-testing/folders/{folder_id}');
    expect(request.pathParams.get('folder_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new FoldersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { force: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/agent-testing/folders/{folder_id}');
    expect(request.pathParams.get('folder_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('force')?.value).toEqual(true);
  });
});
