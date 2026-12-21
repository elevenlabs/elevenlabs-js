import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DependentAgentsClient } from '../../../../../../../../../../src/api/resources/agents/resources/analysisItems/resources/dependentAgents/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('DependentAgentsClient', () => {
  it('get builds the expected request', async () => {
    const service = new DependentAgentsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/analysis-items/{analysis_item_id}/dependent-agents');
    expect(request.pathParams.get('analysis_item_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});
