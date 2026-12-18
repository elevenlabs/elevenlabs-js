import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { WhatsappAccountsClient } from '../../../../../../../../src/api/resources/agents/resources/whatsappAccounts/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('WhatsappAccountsClient', () => {
  it('get builds the expected request', async () => {
    const service = new WhatsappAccountsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/whatsapp-accounts/{phone_number_id}');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new WhatsappAccountsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/whatsapp-accounts/{phone_number_id}');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new WhatsappAccountsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/whatsapp-accounts/{phone_number_id}');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
  });

  it('list builds the expected request', async () => {
    const service = new WhatsappAccountsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ agentId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/whatsapp-accounts');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
  });
});
