import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { PhoneNumbersClient } from '../../../../../../../../src/api/resources/agents/resources/phoneNumbers/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('PhoneNumbersClient', () => {
  it('list builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ provider: 'twilio', agentId: 'test-value', branchId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/phone-numbers');
    expect(request.queryParams.get('provider')?.value).toEqual('twilio');
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/phone-numbers');
  });

  it('get builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/phone-numbers/{phone_number_id}');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/phone-numbers/{phone_number_id}');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/convai/phone-numbers/{phone_number_id}');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
  });

  it('listV2 builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.listV2({
      pageSize: 1,
      search: 'test-value',
      label: 'test-value',
      phoneNumber: 'test-value',
      provider: 'twilio',
      supportsOutbound: true,
      agentId: 'test-value',
      branchId: 'test-value',
      sortBy: 'label',
      sortDirection: 'asc',
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/v2/phone-numbers');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('search')?.value).toEqual('test-value');
    expect(request.queryParams.get('label')?.value).toEqual('test-value');
    expect(request.queryParams.get('phone_number')?.value).toEqual('test-value');
    expect(request.queryParams.get('provider')?.value).toEqual('twilio');
    expect(request.queryParams.get('supports_outbound')?.value).toEqual(true);
    expect(request.queryParams.get('agent_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('branch_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('sort_by')?.value).toEqual('label');
    expect(request.queryParams.get('sort_direction')?.value).toEqual('asc');
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });

  it('getSipMessages builds the expected request', async () => {
    const service = new PhoneNumbersClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getSipMessages('test-value', { pageSize: 1, cursor: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/phone-numbers/{phone_number_id}/sip-messages');
    expect(request.pathParams.get('phone_number_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});
