import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AudioIsolationClient } from '../../../../../../src/api/resources/audioIsolation/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('AudioIsolationClient', () => {
  it('convert builds the expected request', async () => {
    const service = new AudioIsolationClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convert({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/audio-isolation');
  });

  it('list builds the expected request', async () => {
    const service = new AudioIsolationClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ pageSize: 1, page: 1, search: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/audio-isolation/history');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('page')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new AudioIsolationClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/audio-isolation/history/{history_item_id}');
    expect(request.pathParams.get('history_item_id')?.value).toEqual('test-value');
  });

  it('stream builds the expected request', async () => {
    const service = new AudioIsolationClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stream({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/audio-isolation/stream');
  });
});
