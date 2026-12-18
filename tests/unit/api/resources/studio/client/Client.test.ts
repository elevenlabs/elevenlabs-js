import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { StudioClient } from '../../../../../../src/api/resources/studio/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('StudioClient', () => {
  it('createPodcast builds the expected request', async () => {
    const service = new StudioClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.createPodcast({ ...({} as any), safetyIdentifier: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/studio/podcasts');
    expect(request.headers.get('safety-identifier')?.value).toEqual('test-value');
  });
});
