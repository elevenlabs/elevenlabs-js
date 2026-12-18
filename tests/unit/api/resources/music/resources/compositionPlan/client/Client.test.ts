import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { CompositionPlanClient } from '../../../../../../../../src/api/resources/music/resources/compositionPlan/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('CompositionPlanClient', () => {
  it('create builds the expected request', async () => {
    const service = new CompositionPlanClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.create({ ...({} as any), enableLogging: true });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/music/plan');
    expect(request.queryParams.get('enable_logging')?.value).toEqual(true);
  });
});
