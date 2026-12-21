import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TextToVoiceClient } from '../../../../../../src/api/resources/textToVoice/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('TextToVoiceClient', () => {
  it('create builds the expected request', async () => {
    const service = new TextToVoiceClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-voice');
  });

  it('design builds the expected request', async () => {
    const service = new TextToVoiceClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.design({ ...({} as any), outputFormat: 'mp3_22050_32' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-voice/design');
    expect(request.queryParams.get('output_format')?.value).toEqual('mp3_22050_32');
  });

  it('remix builds the expected request', async () => {
    const service = new TextToVoiceClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.remix('test-value', { ...({} as any), outputFormat: 'mp3_22050_32' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-voice/{voice_id}/remix');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('output_format')?.value).toEqual('mp3_22050_32');
  });
});
