import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SingleUseClient } from '../../../../../../../../src/api/resources/tokens/resources/singleUse/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('SingleUseClient', () => {
  it('create builds the expected request', async () => {
    const service = new SingleUseClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create('realtime_scribe', { maxSessionDurationSeconds: 1 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/single-use-token/{token_type}');
    expect(request.pathParams.get('token_type')?.value).toEqual('realtime_scribe');
    expect(request.queryParams.get('max_session_duration_seconds')?.value).toEqual(1);
  });
});
