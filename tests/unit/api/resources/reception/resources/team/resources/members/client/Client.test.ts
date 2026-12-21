import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { MembersClient } from '../../../../../../../../../../src/api/resources/reception/resources/team/resources/members/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('MembersClient', () => {
  it('list builds the expected request', async () => {
    const service = new MembersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/team/members');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('updateRole builds the expected request', async () => {
    const service = new MembersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateRole('test-value', { ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/reception/team/members/{user_id}');
    expect(request.pathParams.get('user_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('remove builds the expected request', async () => {
    const service = new MembersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.remove('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/reception/team/members/{user_id}');
    expect(request.pathParams.get('user_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});
