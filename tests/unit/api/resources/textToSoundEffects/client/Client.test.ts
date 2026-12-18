import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TextToSoundEffectsClient } from '../../../../../../src/api/resources/textToSoundEffects/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('TextToSoundEffectsClient', () => {
  it('convert builds the expected request', async () => {
    const service = new TextToSoundEffectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.convert({ ...({} as any), outputFormat: 'alaw_8000', enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/sound-generation');
    expect(request.queryParams.get('output_format')?.value).toEqual('alaw_8000');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });
});
