import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AudioEffectsClient } from '../../../../../../src/api/resources/audioEffects/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('AudioEffectsClient', () => {
  it('getCatalog builds the expected request', async () => {
    const service = new AudioEffectsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getCatalog();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/audio-effects/catalog');
  });
});
