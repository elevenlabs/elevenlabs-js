import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TextToSpeechClient } from '../../../../../../src/api/resources/textToSpeech/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('TextToSpeechClient', () => {
  it('convert builds the expected request', async () => {
    const service = new TextToSpeechClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convert('test-value', {
      ...({} as any),
      enableLogging: true,
      optimizeStreamingLatency: 1,
      outputFormat: 'alaw_8000',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-speech/{voice_id}');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
    expect(request.queryParams.get('optimize_streaming_latency')?.value).toEqual(1);
    expect(request.queryParams.get('output_format')?.value).toEqual('alaw_8000');
  });

  it('convertWithTimestamps builds the expected request', async () => {
    const service = new TextToSpeechClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convertWithTimestamps('test-value', {
      ...({} as any),
      enableLogging: true,
      optimizeStreamingLatency: 1,
      outputFormat: 'alaw_8000',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-speech/{voice_id}/with-timestamps');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
    expect(request.queryParams.get('optimize_streaming_latency')?.value).toEqual(1);
    expect(request.queryParams.get('output_format')?.value).toEqual('alaw_8000');
  });

  it('stream builds the expected request', async () => {
    const service = new TextToSpeechClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stream('test-value', {
      ...({} as any),
      enableLogging: true,
      optimizeStreamingLatency: 1,
      outputFormat: 'mp3_22050_32',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-speech/{voice_id}/stream');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
    expect(request.queryParams.get('optimize_streaming_latency')?.value).toEqual(1);
    expect(request.queryParams.get('output_format')?.value).toEqual('mp3_22050_32');
  });
});
