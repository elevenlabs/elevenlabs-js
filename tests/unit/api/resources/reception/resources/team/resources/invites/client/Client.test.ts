import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { InvitesClient } from '../../../../../../../../../../src/api/resources/reception/resources/team/resources/invites/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('InvitesClient', () => {
  it('list builds the expected request', async () => {
    const service = new InvitesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/team/invites');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new InvitesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({ xiWorkspaceId: 'test-value', body: {} as never });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/team/invites');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('cancel builds the expected request', async () => {
    const service = new InvitesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.cancel({ ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/reception/team/invites');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});
