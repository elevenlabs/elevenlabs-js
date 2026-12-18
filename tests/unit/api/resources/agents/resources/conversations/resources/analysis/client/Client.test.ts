import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { AnalysisClient } from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/analysis/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('AnalysisClient', () => {
  it('run builds the expected request', async () => {
    const service = new AnalysisClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.run('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/conversations/{conversation_id}/analysis/run');
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });

  it('runEvaluation builds the expected request', async () => {
    const service = new AnalysisClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.runEvaluation('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe(
      '/v1/convai/conversations/{conversation_id}/analysis/evaluations/run',
    );
    expect(request.pathParams.get('conversation_id')?.value).toEqual('test-value');
  });
});
