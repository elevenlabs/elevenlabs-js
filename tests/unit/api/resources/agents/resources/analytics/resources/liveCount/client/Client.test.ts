import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { LiveCountClient } from '../../../../../../../../../../src/api/resources/agents/resources/analytics/resources/liveCount/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('LiveCountClient', () => {
  it('get builds the expected request', async () => {
    const service = new LiveCountClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ agentId: 'test-value', agentIds: [] });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/analytics/live-count');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('agent_ids')?.value).toEqual([]);
  });
});
