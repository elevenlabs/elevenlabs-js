import { describe, it, expect, jest } from '@jest/globals';
const vi = { fn: jest.fn as (...args: any[]) => any };
import { DocumentClient } from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/document/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';

describe('DocumentClient', () => {
  it('updateFile builds the expected request', async () => {
    const service = new DocumentClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.updateFile('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('PATCH');
    expect(request.path).toBe('/v1/convai/knowledge-base/{documentation_id}/update-file');
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
  });

  it('refresh builds the expected request', async () => {
    const service = new DocumentClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.refresh('test-value');

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/knowledge-base/{documentation_id}/refresh');
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
  });

  it('computeRagIndex builds the expected request', async () => {
    const service = new DocumentClient({} as BaseClientOptions);
    const callWithRawResponse = vi.fn().mockResolvedValue({
      data: undefined,
      rawResponse: { status: 200, statusText: 'OK', headers: {} },
    });
    Object.assign(service, { client: { callWithRawResponse } });

    await service.computeRagIndex('test-value', {} as never);

    expect(callWithRawResponse).toHaveBeenCalledTimes(1);
    const request = callWithRawResponse.mock.calls[0][0];
    expect(request.method).toBe('POST');
    expect(request.path).toBe('/v1/convai/knowledge-base/{documentation_id}/rag-index');
    expect(request.pathParams.get('documentation_id')?.value).toEqual('test-value');
  });
});
