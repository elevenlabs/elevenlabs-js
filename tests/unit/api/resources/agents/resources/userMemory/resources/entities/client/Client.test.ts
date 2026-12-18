import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { EntitiesClient } from '../../../../../../../../../../src/api/resources/agents/resources/userMemory/resources/entities/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('EntitiesClient', () => {
  it('delete builds the expected request', async () => {
    const service = new EntitiesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/user-memory/entities/{entity_id}');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('entity_id')?.value).toEqual('test-value');
  });
});
