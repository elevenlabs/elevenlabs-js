import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { LinkClient } from '../../../../../../../../src/api/resources/agents/resources/link/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('LinkClient', () => {
  it('get builds the expected request', async () => {
    const service = new LinkClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/link');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });
});
