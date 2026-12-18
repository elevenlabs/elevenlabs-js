import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ExotelClient } from '../../../../../../../../src/api/resources/agents/resources/exotel/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ExotelClient', () => {
  it('outboundCall builds the expected request', async () => {
    const service = new ExotelClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.outboundCall({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/exotel/outbound-call');
  });
});
