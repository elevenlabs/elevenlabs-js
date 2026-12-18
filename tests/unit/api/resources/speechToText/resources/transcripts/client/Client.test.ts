import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TranscriptsClient } from '../../../../../../../../src/api/resources/speechToText/resources/transcripts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('TranscriptsClient', () => {
  it('get builds the expected request', async () => {
    const service = new TranscriptsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/speech-to-text/transcripts/{transcription_id}');
    expect(request.pathParams.get('transcription_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new TranscriptsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/speech-to-text/transcripts/{transcription_id}');
    expect(request.pathParams.get('transcription_id')?.value).toEqual('test-value');
  });
});
