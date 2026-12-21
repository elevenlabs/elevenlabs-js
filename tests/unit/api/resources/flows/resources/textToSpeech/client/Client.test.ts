import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TextToSpeechClient } from '../../../../../../../../src/api/resources/flows/resources/textToSpeech/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('TextToSpeechClient', () => {
  it('list builds the expected request', async () => {
    const service = new TextToSpeechClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      cursor: 'test-value',
      pageSize: 1,
      status: 'pending',
      modelId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/flows/text-to-speech');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('status')?.value).toEqual('pending');
    expect(request.queryParams.get('model_id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new TextToSpeechClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/flows/text-to-speech');
  });

  it('get builds the expected request', async () => {
    const service = new TextToSpeechClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/flows/text-to-speech/{generation_id}');
    expect(request.pathParams.get('generation_id')?.value).toEqual('test-value');
  });
});
