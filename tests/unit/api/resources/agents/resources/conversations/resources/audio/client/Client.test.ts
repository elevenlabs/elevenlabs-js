import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AudioClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/audio/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('AudioClient', () => {
  it('get builds the expected request', async () => {
    const service = new AudioClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/audio');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });
});
