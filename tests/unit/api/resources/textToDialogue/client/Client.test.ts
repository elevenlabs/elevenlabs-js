import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TextToDialogueClient } from '../../../../../../src/api/resources/textToDialogue/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('TextToDialogueClient', () => {
  it('convert builds the expected request', async () => {
    const service = new TextToDialogueClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convert({ ...({} as any), outputFormat: 'alaw_8000', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-dialogue');
    expect(request.queryParams.get('output_format')?.value).toEqual('alaw_8000');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });

  it('stream builds the expected request', async () => {
    const service = new TextToDialogueClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.stream({ ...({} as any), outputFormat: 'mp3_22050_32', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-dialogue/stream');
    expect(request.queryParams.get('output_format')?.value).toEqual('mp3_22050_32');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });

  it('convertWithTimestamps builds the expected request', async () => {
    const service = new TextToDialogueClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convertWithTimestamps({
      ...({} as any),
      outputFormat: 'alaw_8000',
      enableLogging: true,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/text-to-dialogue/with-timestamps');
    expect(request.queryParams.get('output_format')?.value).toEqual('alaw_8000');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });
});
