import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { LlmUsageClient } from '../../../../../../../../src/api/resources/agents/resources/llmUsage/client/Client';
import type { BaseClientOptions } from '../../../../../../../../src/http/types';

describe('LlmUsageClient', () => {
  it('calculateForAgent builds the expected request', async () => {
    const service = new LlmUsageClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.calculateForAgent('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/agent/{agent_id}/llm-usage/calculate');
    expect(request.pathParams.get('agent_id')?.value).toEqual('test-value');
  });

  it('calculate builds the expected request', async () => {
    const service = new LlmUsageClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.calculate({} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/llm-usage/calculate');
  });
});
