import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { UsageClient } from '../../../../../../../../src/api/resources/workspace/resources/usage/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('UsageClient', () => {
  it('getUsageByProductOverTime builds the expected request', async () => {
    const service = new UsageClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getUsageByProductOverTime({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/analytics/query/usage-by-product-over-time');
  });

  it('getUsage builds the expected request', async () => {
    const service = new UsageClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.getUsage({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/workspace/analytics/usage');
  });
});
