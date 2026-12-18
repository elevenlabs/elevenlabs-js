import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ChunkClient } from '../../../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/chunk/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';

describe('ChunkClient', () => {
  it('get builds the expected request', async () => {
    const service = new ChunkClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.get('test-value', 'test-value', { embeddingModel: 'e5_mistral_7b_instruct' });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/{documentation_id}/chunk/{chunk_id}');
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
    expect(request.pathParams.get('chunk_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('embedding_model')?.value).toEqual('e5_mistral_7b_instruct');
  });
});
