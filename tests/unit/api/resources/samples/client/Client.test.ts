import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { SamplesClient } from '../../../../../../src/api/resources/samples/client/Client';
import type { BaseClientOptions } from '../../../../../../src/http/types';

describe('SamplesClient', () => {
  it('delete builds the expected request', async () => {
    const service = new SamplesClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.delete('test-value', 'test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('DELETE');
    expect(request.path).toBe('/v1/voices/{voice_id}/samples/{sample_id}');
    expect(request.pathParams.get('voice_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('sample_id')?.value).toEqual('test-value');
  });
});
