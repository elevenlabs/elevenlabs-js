import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { MembersClient } from '../../../../../../../../../../src/api/resources/workspace/resources/groups/resources/members/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('MembersClient', () => {
  it('remove builds the expected request', async () => {
    const service = new MembersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.remove('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/groups/{group_id}/members/remove');
    expect(request.pathParams.get('group_id')?.value).toEqual('test-value');
  });

  it('add builds the expected request', async () => {
    const service = new MembersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.add('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/groups/{group_id}/members');
    expect(request.pathParams.get('group_id')?.value).toEqual('test-value');
  });
});
