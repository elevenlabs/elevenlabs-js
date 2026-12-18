import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { BusinessProfileClient } from '../../../../../../../../src/api/resources/reception/resources/businessProfile/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('BusinessProfileClient', () => {
  it('get builds the expected request', async () => {
    const service = new BusinessProfileClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/agent-info');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new BusinessProfileClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update({ ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PUT');
    expect(request.path).toBe('/v1/reception/agent-info');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});
