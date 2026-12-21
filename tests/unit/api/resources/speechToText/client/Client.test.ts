import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SpeechToTextClient } from '../../../../../../src/api/resources/speechToText/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('SpeechToTextClient', () => {
  it('convert builds the expected request', async () => {
    const service = new SpeechToTextClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convert({ ...({} as any), token: 'test-value', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/speech-to-text');
    expect(request.queryParams.get('token')?.value).toEqual('test-value');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });
});
