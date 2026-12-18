import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ApiKeysClient } from '../../../../../../../../src/api/resources/workspaces/resources/apiKeys/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('ApiKeysClient', () => {
  it('disable builds the expected request', async () => {
    const service = new ApiKeysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.disable({ apiKeyName: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspaces/api-keys/disable');
    expect(request.queryParams.get('api_key_name')?.value).toEqual('test-value');
  });
});
