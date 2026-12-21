import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { UserMemoryClient } from '../../../../../../../../src/api/resources/agents/resources/userMemory/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('UserMemoryClient', () => {
  it('erase builds the expected request', async () => {
    const service = new UserMemoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.erase('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/user-memory/erase');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('export builds the expected request', async () => {
    const service = new UserMemoryClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.export('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/user-memory/export');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });
});
