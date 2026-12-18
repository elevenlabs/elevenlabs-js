import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { UserClient } from '../../../../../../src/api/resources/user/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('UserClient', () => {
  it('get builds the expected request', async () => {
    const service = new UserClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ includePicture: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/user');
    expect(request.queryParams.get('include_picture')?.value).toEqual(true);
  });
});
