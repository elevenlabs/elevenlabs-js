import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { BillingPeriodsClient } from '../../../../../../../../../../src/api/resources/reception/resources/workspaces/resources/billingPeriods/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('BillingPeriodsClient', () => {
  it('list builds the expected request', async () => {
    const service = new BillingPeriodsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list({ periods: 1, endedAfterUnix: 0, cursor: 'test-value', pageSize: 1 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/billing-periods');
    expect(request.queryParams.get('periods')?.value).toEqual(1);
    expect(request.queryParams.get('ended_after_unix')?.value).toEqual(0);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
  });

  it('get builds the expected request', async () => {
    const service = new BillingPeriodsClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', { periods: 1, endedAfterUnix: 0 });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/reception/reseller/workspaces/{workspace_id}/billing-periods');
    expect(request.pathParams.get('workspace_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('periods')?.value).toEqual(1);
    expect(request.queryParams.get('ended_after_unix')?.value).toEqual(0);
  });
});
