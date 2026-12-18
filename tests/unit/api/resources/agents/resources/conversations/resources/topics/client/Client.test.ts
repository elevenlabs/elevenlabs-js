import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TopicsClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/topics/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('TopicsClient', () => {
  it('get builds the expected request', async () => {
    const service = new TopicsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', {
      pageSize: 1,
      sortBy: 'conversations',
      sortDirection: 'asc',
      fromUnixSecs: 1,
      toUnixSecs: 1,
      includeEvaluationCriteria: true,
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/agents/{agent_id}/topics');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('sort_by')?.value).toEqual('conversations');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('from_unix_secs')?.value).toEqual(1);
    expect(request.queryParams.get('to_unix_secs')?.value).toEqual(1);
    expect(request.queryParams.get('include_evaluation_criteria')?.value).toEqual(true);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});
