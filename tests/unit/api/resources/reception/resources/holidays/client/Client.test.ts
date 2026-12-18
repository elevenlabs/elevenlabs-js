import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { HolidaysClient } from '../../../../../../../../src/api/resources/reception/resources/holidays/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('HolidaysClient', () => {
  it('list builds the expected request', async () => {
    const service = new HolidaysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({
      xiWorkspaceId: 'test-value',
      startUnix: 1,
      endUnix: 1,
      timeOffType: 'staff',
      resourceId: 'test-value',
      locationId: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/holidays');
    expect(request.queryParams.get('start_unix')?.value).toEqual(1);
    expect(request.queryParams.get('end_unix')?.value).toEqual(1);
    expect(request.queryParams.get('time_off_type')?.value).toEqual('staff');
    expect(request.queryParams.get('resource_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('location_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('create builds the expected request', async () => {
    const service = new HolidaysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({ ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/reception/holidays');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('get builds the expected request', async () => {
    const service = new HolidaysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/holidays/{holiday_id}');
    expect(request.pathParams.get('holiday_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('update builds the expected request', async () => {
    const service = new HolidaysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.update('test-value', { ...({} as any), xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PUT');
    expect(request.path).toBe('/v1/reception/holidays/{holiday_id}');
    expect(request.pathParams.get('holiday_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });

  it('delete builds the expected request', async () => {
    const service = new HolidaysClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', { xiWorkspaceId: 'test-value' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/reception/holidays/{holiday_id}');
    expect(request.pathParams.get('holiday_id')?.value).toEqual('test-value');
    expect(request.headers.get('xi-workspace-id')?.value).toEqual('test-value');
  });
});
