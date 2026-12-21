import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { TeamClient } from '../../../../../../../../../../src/api/resources/reception/resources/workspaces/resources/team/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('TeamClient', () => {
  it('get builds the expected request', async () => {
    const service = new TeamClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/{workspace_id}/team');
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('invite builds the expected request', async () => {
    const service = new TeamClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.invite('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/{workspace_id}/team/invites');
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('resendInvite builds the expected request', async () => {
    const service = new TeamClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.resendInvite('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/reception/reseller/workspaces/{workspace_id}/team/invites/resend',
    );
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('revokeInvite builds the expected request', async () => {
    const service = new TeamClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.revokeInvite('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/reception/reseller/workspaces/{workspace_id}/team/invites/revoke',
    );
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
  });

  it('removeMember builds the expected request', async () => {
    const service = new TeamClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.removeMember('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe(
      '/v1/reception/reseller/workspaces/{workspace_id}/team/members/{user_id}',
    );
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('user_id')?.value).toEqual('test-value');
  });
});
