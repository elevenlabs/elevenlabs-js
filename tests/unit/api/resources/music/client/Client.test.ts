import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { MusicClient } from '../../../../../../src/api/resources/music/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('MusicClient', () => {
  it('videoToMusic builds the expected request', async () => {
    const service = new MusicClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.videoToMusic({
      ...({} as any),
      outputFormat: 'mp3_22050_32',
      enableLogging: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/video-to-music');
    expect(request.queryParams.get('output_format')?.value).toEqual('mp3_22050_32');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });

  it('compose builds the expected request', async () => {
    const service = new MusicClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.compose({ ...({} as any), outputFormat: 'auto', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music');
    expect(request.queryParams.get('output_format')?.value).toEqual('auto');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });

  it('composeDetailed builds the expected request', async () => {
    const service = new MusicClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.composeDetailed({ ...({} as any), outputFormat: 'auto', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/detailed');
    expect(request.queryParams.get('output_format')?.value).toEqual('auto');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });

  it('stream builds the expected request', async () => {
    const service = new MusicClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stream({ ...({} as any), outputFormat: 'auto', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/stream');
    expect(request.queryParams.get('output_format')?.value).toEqual('auto');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });

  it('upload builds the expected request', async () => {
    const service = new MusicClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.upload({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/upload');
  });

  it('separateStems builds the expected request', async () => {
    const service = new MusicClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.separateStems({
      ...({} as any),
      outputFormat: 'mp3_22050_32',
      enableLogging: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/stem-separation');
    expect(request.queryParams.get('output_format')?.value).toEqual('mp3_22050_32');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });
});
