import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { UsersClient } from '../../../../../../../../src/api/resources/agents/resources/users/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('UsersClient', () => {
  it('list builds the expected request', async () => {
    const service = new UsersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      agentId: 'test-value',
      branchId: 'test-value',
      callStartBeforeUnix: 1,
      callStartAfterUnix: 1,
      search: 'test-value',
      pageSize: 1,
      sortBy: 'last_contact_unix_secs',
      sortDirection: 'asc',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/users');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('call_start_before_unix')?.value).toEqual(1);
    expect(request.queryParams.get('call_start_after_unix')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('sort_by')?.value).toEqual('last_contact_unix_secs');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});
