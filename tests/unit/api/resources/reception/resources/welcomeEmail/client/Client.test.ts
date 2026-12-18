import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { WelcomeEmailClient } from '../../../../../../../../src/api/resources/reception/resources/welcomeEmail/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('WelcomeEmailClient', () => {
  it('get builds the expected request', async () => {
    const service = new WelcomeEmailClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get({ language: 'en' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/reseller/welcome-email');
    expect(request.queryParams.get('language')?.value).toEqual('en');
  });

  it('update builds the expected request', async () => {
    const service = new WelcomeEmailClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update({ ...({} as any), language: 'en' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PUT');
    expect(request.path).toBe('/v1/reception/reseller/welcome-email');
    expect(request.queryParams.get('language')?.value).toEqual('en');
  });

  it('reset builds the expected request', async () => {
    const service = new WelcomeEmailClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.reset({ language: 'en' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/reseller/welcome-email/reset');
    expect(request.queryParams.get('language')?.value).toEqual('en');
  });
});
