import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { IvcClient } from '../../../../../../../../src/api/resources/voices/resources/ivc/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('IvcClient', () => {
  it('create builds the expected request', async () => {
    const service = new IvcClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/add');
  });
});
