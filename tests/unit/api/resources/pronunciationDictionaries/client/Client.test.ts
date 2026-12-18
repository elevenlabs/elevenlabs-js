import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { PronunciationDictionariesClient } from '../../../../../../src/api/resources/pronunciationDictionaries/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('PronunciationDictionariesClient', () => {
  it('createFromFile builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createFromFile({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/pronunciation-dictionaries/add-from-file');
  });

  it('createFromRules builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createFromRules({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/pronunciation-dictionaries/add-from-rules');
  });

  it('get builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}');
    expect(request.pathParams.get('pronunciation_dictionary_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}');
    expect(request.pathParams.get('pronunciation_dictionary_id')?.value).toEqual('test-value');
  });

  it('download builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.download('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe(
      '/v1/pronunciation-dictionaries/{dictionary_id}/{version_id}/download',
    );
    expect(request.pathParams.get('dictionary_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('version_id')?.value).toEqual('test-value');
  });

  it('list builds the expected request', async () => {
    const service = new PronunciationDictionariesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
      pageSize: 1,
      sort: 'creation_time_unix',
      sortDirection: 'test-value',
      includeArchived: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/pronunciation-dictionaries');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('sort')?.value).toEqual('creation_time_unix');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('test-value');
    expect(request.queryParams.get('include_archived')?.value).toEqual(true);
  });
});
