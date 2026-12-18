import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SpeechEngineClient } from '../../../../../../src/api/resources/speechEngine/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('SpeechEngineClient', () => {
  it('list builds the expected request', async () => {
    const service = new SpeechEngineClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      pageSize: 100,
      search: 'test-value',
      sortDirection: 'asc',
      sortBy: 'name',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/speech-engine');
    expect(request.queryParams.get('page_size')?.value).toEqual(100);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('sort_by')?.value).toEqual('name');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new SpeechEngineClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/speech-engine');
  });

  it('get builds the expected request', async () => {
    const service = new SpeechEngineClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/speech-engine/{speech_engine_id}');
    expect(request.pathParams.get('speech_engine_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new SpeechEngineClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/speech-engine/{speech_engine_id}');
    expect(request.pathParams.get('speech_engine_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new SpeechEngineClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/speech-engine/{speech_engine_id}');
    expect(request.pathParams.get('speech_engine_id')?.value).toEqual('test-value');
  });

  it('duplicate builds the expected request', async () => {
    const service = new SpeechEngineClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.duplicate('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/speech-engine/{speech_engine_id}/duplicate');
    expect(request.pathParams.get('speech_engine_id')?.value).toEqual('test-value');
  });
});
