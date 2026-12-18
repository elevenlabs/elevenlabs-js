import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { ChunksClient } from '../../../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/chunks/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../../../src/http/types';

describe('ChunksClient', () => {
  it('list builds the expected request', async () => {
    const service = new ChunksClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.list('test-value', {
      embeddingModel: 'e5_mistral_7b_instruct',
      pageSize: 1,
      cursor: 'test-value',
    });

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('GET');
    expect(request.path).toBe('/v1/convai/knowledge-base/{documentation_id}/chunks');
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
    expect(request.queryParams.get('embedding_model')?.value).toEqual('e5_mistral_7b_instruct');
    expect(request.queryParams.get('page_size')?.value).toEqual(1);
    expect(request.queryParams.get('cursor')?.value).toEqual('test-value');
  });
});
