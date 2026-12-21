import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SettingsClient } from '../../../../../../../../src/api/resources/voices/resources/settings/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('SettingsClient', () => {
  it('getDefault builds the expected request', async () => {
    const service = new SettingsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getDefault();

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/voices/settings/default');
  });

  it('get builds the expected request', async () => {
    const service = new SettingsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/voices/{voice_id}/settings');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new SettingsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/voices/{voice_id}/settings/edit');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
  });
});
