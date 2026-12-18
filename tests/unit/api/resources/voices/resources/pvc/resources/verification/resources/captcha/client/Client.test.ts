import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { CaptchaClient } from '../../../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/verification/resources/captcha/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';

describe('CaptchaClient', () => {
  it('get builds the expected request', async () => {
    const service = new CaptchaClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/voices/pvc/{voice_id}/captcha');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });

  it('verify builds the expected request', async () => {
    const service = new CaptchaClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.verify('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/pvc/{voice_id}/captcha');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });
});
