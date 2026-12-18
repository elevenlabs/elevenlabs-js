import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ExecutionsClient } from '../../../../../../../../../../src/api/resources/agents/resources/tools/resources/executions/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('ExecutionsClient', () => {
  it('get builds the expected request', async () => {
    const service = new ExecutionsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', {
      cursor: 'test-value',
      pageSize: 1,
      isError: true,
      agentId: 'test-value',
      branchId: 'test-value',
      startTime: 1,
      endTime: 1,
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/tools/{tool_id}/executions');
    expect(request.pathParams.get('tool_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('is_error')?.value).toEqual(true);
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('start_time')?.value).toEqual(1);
    expect(request.queryParams.get('end_time')?.value).toEqual(1);
  });
});
