import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { HistoryClient } from '../../../../../../src/api/resources/history/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('HistoryClient', () => {
  it('list builds the expected request', async () => {
    const service = new HistoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      pageSize: 1,
      startAfterHistoryItemId: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
      dateBeforeUnix: 1,
      dateAfterUnix: 1,
      sortDirection: 'asc',
      search: 'test-value',
      source: 'TTS',
      sources: [],
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/history');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('start_after_history_item_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('model_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('date_before_unix')?.value).toEqual(1);
    expect(request.queryParams.get('date_after_unix')?.value).toEqual(1);
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('source')?.value).toEqual('TTS');
    expect(request.queryParams.get('sources')?.value).toEqual([]);
  });

  it('get builds the expected request', async () => {
    const service = new HistoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/history/{history_item_id}');
    expect(request.pathParams.get('history_item_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new HistoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/history/{history_item_id}');
    expect(request.pathParams.get('history_item_id')?.value).toEqual('test-value');
  });

  it('getAudio builds the expected request', async () => {
    const service = new HistoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getAudio('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/history/{history_item_id}/audio');
    expect(request.pathParams.get('history_item_id')?.value).toEqual('test-value');
  });

  it('download builds the expected request', async () => {
    const service = new HistoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.download({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/history/download');
  });
});
