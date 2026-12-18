import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { VerificationClient } from '../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/verification/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('VerificationClient', () => {
  it('request builds the expected request', async () => {
    const service = new VerificationClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.request('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/pvc/{voice_id}/verification');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });
});
