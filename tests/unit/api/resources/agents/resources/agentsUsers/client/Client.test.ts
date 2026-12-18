import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AgentsUsersClient } from '../../../../../../../../src/api/resources/agents/resources/agentsUsers/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('AgentsUsersClient', () => {
  it('findByIdentity builds the expected request', async () => {
    const service = new AgentsUsersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.findByIdentity({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/users/find-by-identity');
  });
});
