import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { RulesClient } from '../../../../../../../../src/api/resources/pronunciationDictionaries/resources/rules/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('RulesClient', () => {
  it('set builds the expected request', async () => {
    const service = new RulesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.set('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/set-rules',
    );
    expect(request.pathParams.get('pronunciation_dictionary_id')?.value).toEqual('test-value');
  });

  it('add builds the expected request', async () => {
    const service = new RulesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.add('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/add-rules',
    );
    expect(request.pathParams.get('pronunciation_dictionary_id')?.value).toEqual('test-value');
  });

  it('remove builds the expected request', async () => {
    const service = new RulesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.remove('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/pronunciation-dictionaries/{pronunciation_dictionary_id}/remove-rules',
    );
    expect(request.pathParams.get('pronunciation_dictionary_id')?.value).toEqual('test-value');
  });
});
